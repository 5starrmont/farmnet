# FarmNet Backend (FastAPI)

## Setup

1. Create and activate a virtual environment.

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

2. Create a `.env` file in this directory with:

```
CORS_ORIGINS=*
PORT=8000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/farmnet
```

## Run

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port ${PORT:-8000}
```

## Health Check

- GET `/health` → `{ "status": "ok" }`
