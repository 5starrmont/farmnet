from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.schemas import UserCreate, Token, SignInRequest
from app.core.security import hash_password, verify_password, create_access_token
from app.db.sql import fetch_one, execute


router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/signup", response_model=Token)
def signup(payload: UserCreate):
    try:
        existing = fetch_one("SELECT id FROM users WHERE email = ?" if True else "", [])
        # The above line is a placeholder; proper query decided below
    except Exception:
        existing = None
    # Proper cross-backend query selection
    select_user_by_email_sqlite = "SELECT id FROM users WHERE email = ?"
    select_user_by_email_pg = "SELECT id FROM users WHERE email = %s"
    insert_user_sqlite = "INSERT INTO users (email, full_name, hashed_password, role) VALUES (?, ?, ?, ?)"
    insert_user_pg = "INSERT INTO users (email, full_name, hashed_password, role) VALUES (%s, %s, %s, %s) RETURNING id"

    # Determine placeholder style by trying sqlite-style first
    try:
        existing = fetch_one(select_user_by_email_sqlite, [payload.email])
        is_sqlite = True
    except Exception:
        existing = fetch_one(select_user_by_email_pg, [payload.email])
        is_sqlite = False

    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hpw = hash_password(payload.password)

    if is_sqlite:
        new_id = execute(insert_user_sqlite, [payload.email, payload.full_name, hpw, payload.role])
        user_id = new_id
    else:
        # For Postgres, fetch_one with RETURNING
        row = fetch_one(insert_user_pg, [payload.email, payload.full_name, hpw, payload.role])
        user_id = row["id"] if row else 0

    token = create_access_token({"sub": str(user_id), "email": payload.email})
    return Token(access_token=token)


@router.post("/signin", response_model=Token)
def signin(payload: SignInRequest):
    select_user_sqlite = "SELECT id, email, hashed_password FROM users WHERE email = ?"
    select_user_pg = "SELECT id, email, hashed_password FROM users WHERE email = %s"
    try:
        row = fetch_one(select_user_sqlite, [payload.email])
        if row is None:
            row = fetch_one(select_user_pg, [payload.email])
    except Exception:
        row = fetch_one(select_user_pg, [payload.email])

    if not row or not verify_password(payload.password, row["hashed_password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token({"sub": str(row["id"]), "email": row["email"]})
    return Token(access_token=token)


