# my-test-claude-project

A minimal full-stack app with a FastAPI backend and a Vite + React (TypeScript) frontend.

## Prerequisites

- Python 3.11+
- Node.js 18+

## Backend

```bash
cd backend
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

The API will be available at <http://localhost:8000>.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

The dev server starts at <http://localhost:5173> and proxies `/api` requests to the backend.

## Endpoints

| Method | Path | Response |
|--------|------|----------|
| GET | `/api/hello` | `{"message": "Hello from FastAPI"}` |
