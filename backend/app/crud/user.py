from sqlalchemy.orm import Session
from sqlalchemy import select
from app.db.models import User


def get_user_by_email(db: Session, email: str) -> User | None:
    stmt = select(User).where(User.email == email)
    return db.execute(stmt).scalars().first()


def create_user(db: Session, *, email: str, full_name: str | None, hashed_password: str, role: str) -> User:
    user = User(email=email, full_name=full_name, hashed_password=hashed_password, role=role)
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


