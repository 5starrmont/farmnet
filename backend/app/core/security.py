from datetime import datetime, timedelta, timezone
from typing import Any, Optional

from passlib.context import CryptContext
import jwt
import os


pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(data: dict[str, Any], expires_minutes: int = 60) -> str:
    secret = os.getenv("SECRET_KEY", "dev-secret-change-me")
    algorithm = os.getenv("JWT_ALG", "HS256")
    expire = datetime.now(tz=timezone.utc) + timedelta(minutes=expires_minutes)
    to_encode = {**data, "exp": expire}
    return jwt.encode(to_encode, secret, algorithm=algorithm)


def decode_access_token(token: str) -> Optional[dict[str, Any]]:
    secret = os.getenv("SECRET_KEY", "dev-secret-change-me")
    algorithms = [os.getenv("JWT_ALG", "HS256")]
    try:
        return jwt.decode(token, secret, algorithms=algorithms)
    except jwt.PyJWTError:
        return None


