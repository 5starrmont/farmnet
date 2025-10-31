from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from app.core.config import settings
from app.db.session import Base, engine, SessionLocal
from app.db import models  # noqa: F401
from app.db.models import Investment, Transaction, InvestmentInvestor, User
from app.routers.auth import router as auth_router
from app.routers.farmer import router as farmer_router
from app.routers.investor import router as investor_router
from sqlalchemy import text
from fastapi.responses import JSONResponse
from fastapi.requests import Request
from app.db.sql import init_schema

load_dotenv()

app = FastAPI(title="FarmNet API", version="0.1.0", debug=True)

allowed_origins = settings.cors_origins

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    db_ok = False
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
            db_ok = True
    except Exception:
        db_ok = False
    return {"status": "ok", "database": "ok" if db_ok else "down"}


@app.on_event("startup")
def on_startup() -> None:
    # Auto-create tables; later we can switch to Alembic migrations
    Base.metadata.create_all(bind=engine)
    init_schema()
    # Seed initial investments if empty
    db = SessionLocal()
    try:
        count = db.query(Investment).count()
        if count == 0:
            seed = [
                Investment(
                    name="Nakuru Greenhouse Tomatoes",
                    target=1200000,
                    raised=1200000,
                    status="Active",
                    location="Nakuru, Kenya",
                    address="Section 58, Lanet, Nakuru County",
                    size_hectares=2.5,
                    crop="Tomatoes",
                    lat=-0.3031,
                    lng=36.0800,
                    geo_status="Pending",
                    image="https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=1200&auto=format&fit=crop",
                    description="High-yield tomato greenhouse project focused on year-round production and local market supply.",
                ),
                Investment(
                    name="Kirinyaga Tea Expansion",
                    target=2000000,
                    raised=1250000,
                    status="Active",
                    location="Kirinyaga, Kenya",
                    address="Kutus Ward, Kirinyaga Central, Kirinyaga County",
                    size_hectares=5.0,
                    crop="Tea",
                    lat=-0.4871,
                    lng=37.3309,
                    geo_status="Approved",
                    image="https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1200&auto=format&fit=crop",
                    description="Expanding tea acreage and processing capacity to meet regional demand.",
                ),
                Investment(
                    name="Eldoret Dairy Upgrade",
                    target=900000,
                    raised=450000,
                    status="Active",
                    location="Eldoret, Kenya",
                    address="Kapseret, Uasin Gishu County",
                    size_hectares=3.2,
                    crop="Fodder (Dairy)",
                    lat=0.5143,
                    lng=35.2698,
                    geo_status="Declined",
                    image="https://images.unsplash.com/photo-1518655048521-f130df041f66?q=80&w=1200&auto=format&fit=crop",
                    description="Modernizing dairy equipment and feed systems to increase milk output.",
                ),
                Investment(
                    name="Meru Avocado Expansion",
                    target=1500000,
                    raised=300000,
                    status="Active",
                    location="Meru, Kenya",
                    address="Nkubu, Meru County",
                    size_hectares=4.0,
                    crop="Avocado",
                    lat=-0.1019,
                    lng=37.6529,
                    geo_status="Pending",
                    image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop",
                    description="Expanding Hass avocado orchards to meet export demand.",
                ),
                Investment(
                    name="Bomet Tea Irrigation",
                    target=1100000,
                    raised=200000,
                    status="Active",
                    location="Bomet, Kenya",
                    address="Silibwet, Bomet County",
                    size_hectares=3.5,
                    crop="Tea",
                    lat=-0.7811,
                    lng=35.3416,
                    geo_status="Pending",
                    image="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop",
                    description="Installing drip irrigation to stabilize tea yields through dry seasons.",
                ),
                Investment(
                    name="Makueni Mango Processing",
                    target=1800000,
                    raised=600000,
                    status="Active",
                    location="Makueni, Kenya",
                    address="Wote, Makueni County",
                    size_hectares=6.0,
                    crop="Mango",
                    lat=-1.8040,
                    lng=37.6200,
                    geo_status="Approved",
                    image="https://images.unsplash.com/photo-1542838686-73f2f2b4c3b8?q=80&w=1200&auto=format&fit=crop",
                    description="Upgrading processing line for mango pulp and dried slices for export.",
                ),
            ]
            db.add_all(seed)
            db.commit()
        # Seed sample transactions to enable ROI
        tcount = db.query(Transaction).count()
        if tcount == 0:
            invs = {i.name: i.id for i in db.query(Investment).all()}
            # Ensure a few investor users exist
            if db.query(User).filter(User.role == "investor").count() < 3:
                db.add_all([
                    User(email="inv1@example.com", full_name="Achieng Odhiambo", hashed_password="", role="investor"),
                    User(email="inv2@example.com", full_name="Mwangi Njoroge", hashed_password="", role="investor"),
                    User(email="inv3@example.com", full_name="Wanjiru Wambui", hashed_password="", role="investor"),
                ])
                db.commit()
            inv_users = [u.id for u in db.query(User).filter(User.role == "investor").all()]
            tx_seed = [
                # Nakuru incomes
                Transaction(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), type="income", title="Sale to Nairobi Market", amount=280000),
                Transaction(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), type="income", title="Sale to Nakuru Grocers", amount=190000),
                # Nakuru expenses
                Transaction(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), type="expense", title="Seeds & Seedlings", amount=85000),
                Transaction(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), type="expense", title="Fertilizers", amount=62000),
                Transaction(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), type="expense", title="Labor", amount=112000),
                Transaction(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), type="expense", title="Irrigation & Utilities", amount=54000),

                # Kirinyaga incomes/expenses
                Transaction(investment_id=invs.get("Kirinyaga Tea Expansion", 2), type="income", title="Tea Auction", amount=650000),
                Transaction(investment_id=invs.get("Kirinyaga Tea Expansion", 2), type="expense", title="Fertilizer", amount=120000),
                Transaction(investment_id=invs.get("Kirinyaga Tea Expansion", 2), type="expense", title="Labor", amount=160000),

                # Eldoret incomes/expenses
                Transaction(investment_id=invs.get("Eldoret Dairy Upgrade", 3), type="income", title="Milk Sales", amount=310000),
                Transaction(investment_id=invs.get("Eldoret Dairy Upgrade", 3), type="expense", title="Feed", amount=140000),
                Transaction(investment_id=invs.get("Eldoret Dairy Upgrade", 3), type="expense", title="Maintenance", amount=80000),
            ]
            db.add_all(tx_seed)
            db.commit()
            # Seed investor participation counts
            ii_seed = [
                InvestmentInvestor(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), investor_user_id=inv_users[0], amount=150000),
                InvestmentInvestor(investment_id=invs.get("Nakuru Greenhouse Tomatoes", 1), investor_user_id=inv_users[1], amount=120000),
                InvestmentInvestor(investment_id=invs.get("Kirinyaga Tea Expansion", 2), investor_user_id=inv_users[1], amount=250000),
                InvestmentInvestor(investment_id=invs.get("Eldoret Dairy Upgrade", 3), investor_user_id=inv_users[2], amount=90000),
            ]
            db.add_all(ii_seed)
            db.commit()
    finally:
        db.close()


app.include_router(auth_router)
app.include_router(farmer_router)
app.include_router(investor_router)


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"error": str(exc)})


