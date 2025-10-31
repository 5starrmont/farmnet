from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from pydantic import BaseModel

from app.deps import get_db
from app.db.models import User, Profile, Investment, InvestmentInvestor
from app.core.security import decode_access_token


router = APIRouter(prefix="/investor", tags=["investor"])


class ProfileUpdate(BaseModel):
  fullName: str | None = None
  phone: str | None = None
  nationalId: str | None = None
  address: str | None = None


def _current_investor_user_id(db: Session, authorization: str | None) -> int:
  # Prefer JWT if provided
  if authorization and authorization.lower().startswith("bearer "):
    token = authorization.split(" ", 1)[1]
    data = decode_access_token(token)
    if data and data.get("sub"):
      return int(data["sub"])
  # Fallback: most recent investor
  user = db.query(User).filter(User.role == "investor").order_by(User.id.desc()).first()
  if user:
    return user.id
  demo = User(email="investor@example.com", full_name="Demo Investor", hashed_password="", role="investor")
  db.add(demo)
  db.commit()
  db.refresh(demo)
  return demo.id


@router.get("/profile")
def get_profile(db: Session = Depends(get_db), authorization: str | None = Header(default=None)):
  user_id = _current_investor_user_id(db, authorization)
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
def update_profile(payload: ProfileUpdate, db: Session = Depends(get_db), authorization: str | None = Header(default=None)):
  user_id = _current_investor_user_id(db, authorization)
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


class InvestRequest(BaseModel):
  investmentId: int
  amount: int
  paymentMethod: str | None = None  # mpesa | crypto | bank | other
  reference: str | None = None


@router.post("/invest")
def invest(payload: InvestRequest, db: Session = Depends(get_db), authorization: str | None = Header(default=None)):
  investor_user_id = _current_investor_user_id(db, authorization)
  inv = db.get(Investment, payload.investmentId)
  if not inv:
    raise HTTPException(status_code=404, detail="Investment not found")
  if payload.amount <= 0:
    raise HTTPException(status_code=400, detail="Invalid amount")
  inv.raised = (inv.raised or 0) + payload.amount
  # Upsert investor record
  ii = db.query(InvestmentInvestor).filter(
    InvestmentInvestor.investment_id == payload.investmentId,
    InvestmentInvestor.investor_user_id == investor_user_id,
  ).first()
  if ii:
    ii.amount += payload.amount
  else:
    ii = InvestmentInvestor(investment_id=payload.investmentId, investor_user_id=investor_user_id, amount=payload.amount)
    db.add(ii)
  db.commit()
  # In real system, we'd record a payment intent/transaction with method & reference
  return {"ok": True, "newRaised": inv.raised}

