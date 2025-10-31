from pydantic import BaseModel
import os


class Settings(BaseModel):
    # Fallback to SQLite for local/dev to avoid Docker requirement
    database_url: str = os.getenv(
        "DATABASE_URL",
        "sqlite:///./farmnet.db",
    )
    cors_origins: list[str] = os.getenv("CORS_ORIGINS", "*").split(",")

    @property
    def is_sqlite(self) -> bool:
        return self.database_url.startswith("sqlite")


settings = Settings()


