# Deploy on Render (Option A)

## One-click with Blueprint
1. Push this repo to GitHub.
2. On Render, **New > Blueprint** and select the repo.
3. Render reads `render.yaml`:
   - Creates `jungginet-db` (PostgreSQL)
   - Builds the Docker image
   - Sets env vars automatically
4. First boot runs migrations then starts the app.

Health check: `GET /health`

## Manual (Web Service)
- Create PostgreSQL on Render first and copy connection env.
- Create **Web Service** from your GitHub repo, Environment: Docker.
- Add env vars (PORT=10000, JWT_SECRET, DB_*).
- Start command:
  ```bash
  bash -lc "npm run migration:run && node dist/main.js"
  ```

## Neon (Option B)
If you prefer Neon:
- Create a Neon project and database.
- Set env:
  - DB_HOST: `<neon-host>`
  - DB_PORT: `5432`
  - DB_USER / DB_PASS / DB_NAME
- Remove database block in `render.yaml` or keep Render web only.

## Notes
- Exposes port **3000** inside container but Render maps to **10000** via `PORT` env.
- CORS/HTTPS/Domain: configure in Render dashboard.
- Logs: visible in Render dashboard.
