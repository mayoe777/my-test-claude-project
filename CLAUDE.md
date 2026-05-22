# Project: my-test-claude-project

## Stack
- Backend: Python 3.11+ with FastAPI, in ./backend
- Frontend: Vite + React (TypeScript) in ./frontend
- Package managers: pip + venv for Python, npm for JS

## Conventions
- Backend uses async endpoints where reasonable
- Frontend uses functional components and hooks
- API routes live under /api/*
- Keep .venv and node_modules out of git

## How to run
- Backend: `cd backend && .venv\Scripts\activate && uvicorn main:app --reload`
- Frontend: `cd frontend && npm run dev`