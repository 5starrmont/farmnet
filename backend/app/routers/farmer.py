from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.deps import get_db
from app.db.models import Investment, Transaction, Profile, User, InvestmentInvestor
from sqlalchemy import func
from pydantic import BaseModel

router = APIRouter(prefix="/farmer", tags=["farmer"])


@router.get("/dashboard")
def get_farmer_dashboard():
    return {
        "stats": [
            {"title": "Total Investments", "value": "KES 45,000", "change": "+12% from last month", "trend": "up", "icon": "TrendingUp"},
            {"title": "Active Investors", "value": "23", "change": "+3 new this month", "trend": "up", "icon": "Users"},
            {"title": "Monthly Expenses", "value": "KES 8,500", "change": "-5% from last month", "trend": "down", "icon": "DollarSign"},
            {"title": "Products Listed", "value": "12", "change": "2 pending approval", "trend": "neutral", "icon": "Package"},
        ],
        "opportunities": [
            {
                "id": 1,
                "name": "Nakuru Greenhouse Tomatoes",
                "target": "KES 1,200,000",
                "raised": "KES 1,200,000",
                "image": "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
            },
            {
                "id": 2,
                "name": "Kirinyaga Tea Expansion",
                "target": "KES 2,000,000",
                "raised": "KES 2,000,000",
                "image": "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1200&auto=format&fit=crop",
            },
            {
                "id": 3,
                "name": "Eldoret Dairy Upgrade",
                "target": "KES 900,000",
                "raised": "KES 900,000",
                "image": "https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=1200&auto=format&fit=crop",
            },
        ],
        "recentInvestments": [
            {
                "investor": "Achieng'Odhiambo",
                "amount": "KES 250,000",
                "project": "Nakuru Greenhouse Tomatoes",
                "opportunityId": 1,
                "date": "2 days ago",
            },
            {
                "investor": "Mwangi Njoroge",
                "amount": "KES 650,000",
                "project": "Kirinyaga Tea Expansion",
                "opportunityId": 2,
                "date": "5 days ago",
            },
            {
                "investor": "Wanjiru Wambui",
                "amount": "KES 120,000",
                "project": "Eldoret Dairy Upgrade",
                "opportunityId": 3,
                "date": "1 week ago",
            },
        ],
    }


@router.get("/investments")
def list_investments(db: Session = Depends(get_db)):
    rows = db.query(Investment).all()
    # Aggregate transactions by investment_id
    tx = db.query(Transaction.investment_id, Transaction.type, Transaction.amount).all()
    # Aggregate investors count
    inv_counts = dict(
        db.query(InvestmentInvestor.investment_id, func.count(InvestmentInvestor.id))
        .group_by(InvestmentInvestor.investment_id)
        .all()
    )
    income_map: dict[int, int] = {}
    expense_map: dict[int, int] = {}
    for inv_id, ttype, amount in tx:
        if ttype == "income":
            income_map[inv_id] = income_map.get(inv_id, 0) + amount
        elif ttype == "expense":
            expense_map[inv_id] = expense_map.get(inv_id, 0) + amount

    items = []
    for r in rows:
        income = income_map.get(r.id, 0)
        expenses = expense_map.get(r.id, 0)
        base = r.raised or r.target or 1
        roi = ((income - expenses) / base) * 100
        items.append(
            {
                "id": r.id,
                "name": r.name,
                "target": r.target,
                "raised": r.raised,
                "image": r.image,
                "income": income,
                "expenses": expenses,
                "roi": roi,
                "investors": inv_counts.get(r.id, 0),
            }
        )
    return {"items": items}


@router.get("/investments/{investment_id}")
def get_investment(investment_id: int, db: Session = Depends(get_db)):
    r = db.get(Investment, investment_id)
    if not r:
        raise HTTPException(status_code=404, detail="Investment not found")
    # Aggregate cashflow for ROI
    tx = db.query(Transaction).filter(Transaction.investment_id == investment_id).all()
    income = sum(t.amount for t in tx if t.type == "income")
    expenses = sum(t.amount for t in tx if t.type == "expense")
    base = r.raised or r.target or 1
    roi = ((income - expenses) / base) * 100
    return {
        "id": r.id,
        "name": r.name,
        "target": r.target,
        "raised": r.raised,
        "status": r.status,
        "location": r.location,
        "address": r.address,
        "sizeHectares": r.size_hectares,
        "crop": r.crop,
        "lat": r.lat,
        "lng": r.lng,
        "geoStatus": r.geo_status,
        "image": r.image,
        "description": r.description,
        "startDate": r.created_at.date().isoformat(),
        "income": income,
        "expenses": expenses,
        "roi": roi,
    }


class InvestmentCreate(BaseModel):
    name: str
    target: int
    location: str | None = None
    address: str | None = None
    crop: str | None = None
    sizeHectares: float | None = None
    lat: float | None = None
    lng: float | None = None
    description: str | None = None
    image: str | None = None


@router.post("/investments")
def create_investment(payload: InvestmentCreate, db: Session = Depends(get_db)):
    inv = Investment(
        name=payload.name,
        target=payload.target,
        location=payload.location,
        address=payload.address,
        crop=payload.crop,
        size_hectares=payload.sizeHectares,
        lat=payload.lat,
        lng=payload.lng,
        description=payload.description,
        image=payload.image,
        raised=0,
        status="Active",
        geo_status="Pending",
    )
    db.add(inv)
    db.commit()
    db.refresh(inv)
    return {"id": inv.id}


@router.get("/expenses-summary")
def expenses_summary():
    categories = [
        {"name": "Labor", "amount": 285000},
        {"name": "Fertilizer", "amount": 162000},
        {"name": "Seeds & Supplies", "amount": 115000},
        {"name": "Utilities", "amount": 74000},
        {"name": "Transportation", "amount": 58000},
        {"name": "Equipment", "amount": 92500},
    ]
    total = sum(c["amount"] for c in categories) or 1
    for c in categories:
        c["percentage"] = round((c["amount"] / total) * 100)
    recent = [
        {"investment": "Nakuru Greenhouse Tomatoes", "category": "Labor", "description": "March payouts", "amount": 112000, "date": "2025-03-01", "status": "Paid"},
        {"investment": "Kirinyaga Tea Expansion", "category": "Fertilizer", "description": "Top dressing", "amount": 62000, "date": "2025-03-05", "status": "Paid"},
        {"investment": "Eldoret Dairy Upgrade", "category": "Utilities", "description": "Power & water", "amount": 54000, "date": "2025-03-08", "status": "Paid"},
        {"investment": "Nakuru Greenhouse Tomatoes", "category": "Seeds & Supplies", "description": "Seedlings", "amount": 85000, "date": "2025-02-24", "status": "Paid"},
    ]
    return {
        "totals": {
            "totalExpenses": total,
            "largestCategory": max(categories, key=lambda x: x["amount"]) if categories else None,
            "quarter": 682500,
        },
        "recent": recent,
        "byCategory": categories,
    }


@router.get("/investments/{investment_id}/investors")
def get_investors(investment_id: int):
    data = {
        1: [
            {"name": "Achieng' Odhiambo", "phone": "+254712345678", "amount": 300000, "avatar": "https://images.unsplash.com/photo-1520975922138-08f7d07b9ae5?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Mwangi Njoroge", "phone": "+254722111222", "amount": 200000, "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Wanjiru Wambui", "phone": "+254733444555", "amount": 150000, "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Otieno Ouma", "phone": "+254701998877", "amount": 150000, "avatar": "https://images.unsplash.com/photo-1546961329-78bef0414d7c?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Chebet Kiptoo", "phone": "+254710223344", "amount": 120000, "avatar": "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Abdi Hussein", "phone": "+254729556677", "amount": 100000, "avatar": "https://images.unsplash.com/photo-1545996124-0501ebae84d5?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Amina Mohamed", "phone": "+254745112233", "amount": 80000, "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Mutiso Musyoka", "phone": "+254738667788", "amount": 60000, "avatar": "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Kamau Karanja", "phone": "+254711333999", "amount": 40000, "avatar": "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=256&h=256&fit=crop&crop=faces"},
        ],
        2: [
            {"name": "Naliaka Nabwire", "phone": "+254748556677", "amount": 500000, "avatar": "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Brian Ochieng", "phone": "+254724998877", "amount": 400000, "avatar": "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Zainab Abdalla", "phone": "+254746223355", "amount": 350000, "avatar": "https://images.unsplash.com/photo-1520975922138-08f7d07b9ae5?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Kipkorir Tanui", "phone": "+254701223311", "amount": 300000, "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Njeri Mwangi", "phone": "+254733889900", "amount": 250000, "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Omollo Odede", "phone": "+254711445566", "amount": 150000, "avatar": "https://images.unsplash.com/photo-1546961329-78bef0414d7c?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Faith Wairimu", "phone": "+254742667788", "amount": 50000, "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop&crop=faces"},
        ],
        3: [
            {"name": "Kelvin Kiplangat", "phone": "+254700112233", "amount": 250000, "avatar": "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Aisha Noor", "phone": "+254734556677", "amount": 200000, "avatar": "https://images.unsplash.com/photo-1520975922138-08f7d07b9ae5?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Wekesa Barasa", "phone": "+254744223344", "amount": 150000, "avatar": "https://images.unsplash.com/photo-1545996124-0501ebae84d5?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Nduta Wanjiku", "phone": "+254739998877", "amount": 120000, "avatar": "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Said Ali", "phone": "+254728334455", "amount": 90000, "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Omondi Onyango", "phone": "+254741223366", "amount": 60000, "avatar": "https://images.unsplash.com/photo-1546961329-78bef0414d7c?q=80&w=256&h=256&fit=crop&crop=faces"},
            {"name": "Tasha Waceke", "phone": "+254735667788", "amount": 30000, "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&fit=crop&crop=faces"},
        ],
    }
    return {"items": data.get(investment_id, [])}


class ProfileUpdate(BaseModel):
    fullName: str | None = None
    phone: str | None = None
    nationalId: str | None = None
    address: str | None = None


def _demo_current_user_id(db: Session) -> int:
    user = db.query(User).first()
    if user:
        return user.id
    # Create a demo user if none exists
    demo = User(email="farmer@example.com", full_name="Demo Farmer", hashed_password="", role="farmer")
    db.add(demo)
    db.commit()
    db.refresh(demo)
    return demo.id


@router.get("/profile")
def get_profile(db: Session = Depends(get_db)):
    user_id = _demo_current_user_id(db)
    user = db.get(User, user_id)
    prof = db.query(Profile).filter(Profile.user_id == user_id).first()
    if not prof:
        prof = Profile(user_id=user_id)
        db.add(prof)
        db.commit()
        db.refresh(prof)
    return {
        "fullName": user.full_name,
        "email": user.email,
        "phone": prof.phone,
        "nationalId": prof.national_id,
        "address": prof.address,
        "verified": prof.verified,
    }


@router.post("/profile")
def update_profile(payload: ProfileUpdate, db: Session = Depends(get_db)):
    user_id = _demo_current_user_id(db)
    user = db.get(User, user_id)
    prof = db.query(Profile).filter(Profile.user_id == user_id).first()
    if not prof:
        prof = Profile(user_id=user_id)
        db.add(prof)
        db.commit()
        db.refresh(prof)
    if prof.verified:
        raise HTTPException(status_code=403, detail="Profile is verified and cannot be edited")
    if payload.fullName is not None:
        user.full_name = payload.fullName
    if payload.phone is not None:
        prof.phone = payload.phone
    if payload.nationalId is not None:
        prof.national_id = payload.nationalId
    if payload.address is not None:
        prof.address = payload.address
    db.commit()
    return {"ok": True}


@router.get("/credit-score")
def credit_score(db: Session = Depends(get_db)):
    user_id = _demo_current_user_id(db)
    # Profile factor
    prof = db.query(Profile).filter(Profile.user_id == user_id).first()
    verified = bool(prof and prof.verified)
    # ROI factor
    rows = db.query(Investment).all()
    tx = db.query(Transaction.investment_id, Transaction.type, Transaction.amount).all()
    income_map: dict[int, int] = {}
    expense_map: dict[int, int] = {}
    for inv_id, ttype, amount in tx:
        if ttype == "income":
            income_map[inv_id] = income_map.get(inv_id, 0) + amount
        else:
            expense_map[inv_id] = expense_map.get(inv_id, 0) + amount
    total_income = sum(income_map.values())
    total_expenses = sum(expense_map.values())
    total_base = sum([(r.raised or r.target or 0) for r in rows]) or 1
    net_profit = total_income - total_expenses
    roi_percent = (net_profit / total_base) * 100

    # Simple score model: base 500, +100 if verified, + roi factor, - high expense ratio
    score = 500
    if verified:
        score += 100
    score += max(min(roi_percent, 100), -100)  # clamp roi contribution
    expense_ratio = total_expenses / (total_income + 1)
    score -= min(int(expense_ratio * 50), 100)
    score = int(max(min(score, 900), 300))

    return {
        "score": score,
        "band": "Excellent" if score >= 800 else "Good" if score >= 700 else "Fair" if score >= 600 else "Needs Improvement",
        "factors": {
            "verified": verified,
            "roiPercent": round(roi_percent, 1),
            "income": total_income,
            "expenses": total_expenses,
            "expenseRatio": round(expense_ratio, 2),
        },
    }


