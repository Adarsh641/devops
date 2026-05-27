# TaskFlow 🚀

A containerised task manager with full **Docker** setup and **GitHub Actions CI/CD** pipeline.

---

## 📁 Project Structure

```
taskflow/
├── frontend/
│   ├── index.html          # App UI (HTML/CSS/JS)
│   ├── Dockerfile          # nginx:alpine image
│   └── nginx.conf          # Custom nginx config
├── backend/
│   ├── server.js           # Express REST API
│   ├── package.json
│   ├── Dockerfile          # Multi-stage Node image
│   └── .dockerignore
├── docker-compose.yml      # Full stack orchestration
└── .github/
    └── workflows/
        └── ci-cd.yml       # GitHub Actions pipeline
```

---

## 🐳 Docker — Quick Start

### Prerequisites
- Docker ≥ 24
- Docker Compose v2

### Run locally
```bash
# Build and start all services
docker compose up --build

# Frontend → http://localhost:8080
# Backend API → http://localhost:3000
```

### Useful commands
```bash
# View running containers
docker compose ps

# View logs
docker compose logs -f

# Stop everything
docker compose down

# Stop and remove volumes
docker compose down -v

# Rebuild a single service
docker compose up --build frontend
```

---

## ⚙️ CI/CD Pipeline (GitHub Actions)

The pipeline in `.github/workflows/ci-cd.yml` runs on every **push to `main`** or **pull request**:

| Step | Job | Trigger |
|------|-----|---------|
| 1 | **Lint & Format** | All branches |
| 2 | **Unit Tests** | All branches |
| 3 | **Docker Build** | All branches |
| 4 | **Push to GHCR** | `main` only |
| 5 | **Deploy to Prod** | `main` only |

### Required Secrets (GitHub → Settings → Secrets)

| Secret | Description |
|--------|-------------|
| `PROD_HOST` | Production server IP/hostname |
| `PROD_USER` | SSH username |
| `PROD_SSH_KEY` | Private SSH key |

---

## 🔌 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/tasks` | List all tasks |
| POST | `/api/tasks` | Create task `{text, tag}` |
| PATCH | `/api/tasks/:id` | Toggle done |
| DELETE | `/api/tasks/:id` | Delete task |

---

## 🏗️ Architecture

```
Browser
  │
  ▼
[Frontend — nginx:alpine :8080]
  │  (proxies /api requests)
  ▼
[Backend API — node:18-alpine :3000]
  │
  ▼
[Redis — redis:7-alpine]   ← session / cache
```

All services share `taskflow-net` bridge network.
Redis data persists via named volume `redis-data`.
