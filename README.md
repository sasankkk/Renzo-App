Renzo — MVP monorepo

This repository contains a minimal scaffold for the Renzo MVP:

- backend/: Node.js + Express API (auth, profiles, uploads, verify proxy)
- ai-service/: FastAPI microservice stub for authenticity verification
- docker-compose.yml to bring both services up locally

Quick start (Windows PowerShell):

1) Build and start services with Docker Compose

```powershell
docker-compose up --build
```

2) Backend health: http://localhost:4000/health
3) AI health: http://localhost:8000/health

Notes:
- The AI service is a stub. Replace `ai-service/app.py` with real ML model logic.
- Add a `.env` file in `backend/` to configure secrets and DB connection.
