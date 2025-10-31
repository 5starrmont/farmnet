from __future__ import annotations

import os
import sqlite3
from typing import Any, Iterable, Optional

import psycopg

from app.core.config import settings


def _is_sqlite() -> bool:
    return settings.database_url.startswith("sqlite")


def get_connection():
    if _is_sqlite():
        path = settings.database_url.replace("sqlite:///", "")
        conn = sqlite3.connect(path, check_same_thread=False)
        conn.row_factory = sqlite3.Row
        return conn
    return psycopg.connect(settings.database_url)


def init_schema() -> None:
    ddl = (
        """
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY %s,
            email VARCHAR(255) UNIQUE NOT NULL,
            full_name VARCHAR(255),
            hashed_password VARCHAR(255) NOT NULL,
            role VARCHAR(50) NOT NULL DEFAULT 'farmer',
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        );
        """
        % ("AUTOINCREMENT" if _is_sqlite() else "GENERATED ALWAYS AS IDENTITY")
    )
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute(ddl)
        conn.commit()


def fetch_one(query: str, params: Iterable[Any] | None = None) -> Optional[dict[str, Any]]:
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute(query, params or [])
        row = cur.fetchone()
        if not row:
            return None
        if isinstance(row, sqlite3.Row):
            return {k: row[k] for k in row.keys()}
        # psycopg returns tuples by default; use cursor.description for names
        columns = [d[0] for d in cur.description]
        return {columns[i]: row[i] for i in range(len(columns))}


def execute(query: str, params: Iterable[Any] | None = None) -> int:
    with get_connection() as conn:
        cur = conn.cursor()
        cur.execute(query, params or [])
        conn.commit()
        # Return last inserted id when possible
        if _is_sqlite():
            return cur.lastrowid  # type: ignore[attr-defined]
        # For Postgres with RETURNING id we rely on caller; otherwise 0
        return 0


