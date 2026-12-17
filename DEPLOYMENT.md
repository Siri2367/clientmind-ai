# Render deployment

This repository is configured for Render only: Static Site frontend, Node web service backend, and managed PostgreSQL database.

## 1. Push to GitHub

```bash
git init
git add .
git commit -m "Build ClientMind AI"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/clientmind-ai.git
git push -u origin main
```

Never commit `.env` files or API keys.

## 2. Create a Render Blueprint

1. Sign in to Render and choose **New → Blueprint**.
2. Connect the GitHub repository.
3. Render reads the root `render.yaml` and proposes `clientmind-db`, `clientmind-api`, and `clientmind-web`.
4. Review the plan and create the resources.

The backend build runs `npm install`, `prisma generate` and the TypeScript build. Startup runs `prisma migrate deploy`, the repeatable demo seed, and the API server. The frontend builds Vite and publishes `client/dist`.

## 3. Configure backend environment variables

Set these in the `clientmind-api` service:

- `DATABASE_URL`: Render injects the internal PostgreSQL connection string from the Blueprint.
- `JWT_SECRET`: Render generates this value. Do not replace it with a public/demo secret.
- `FRONTEND_URL`: set to the exact deployed static-site origin (for example `https://clientmind-web.onrender.com`).
- `GROQ_API_KEY`: your private Groq API key.
- `GROQ_MODEL`: `openai/gpt-oss-120b` or another model enabled for your Groq account.
- `HINDSIGHT_API_KEY`: your private Hindsight API key.
- `HINDSIGHT_BASE_URL`: `https://api.hindsight.ai` for Hindsight Cloud, or the API endpoint for your own deployment.
- `DEMO_SEED`: keep `false` for a normal production app. For a judge/demo environment only, set `true` and provide `DEMO_PASSWORD` below.
- `DEMO_PASSWORD`: a strong, private demo password. The seed resets the demo account password to this value on each run.

`PORT` is provided by Render. Do not hardcode it. The server binds to `0.0.0.0`.

## 4. Configure frontend

Set `VITE_API_URL` on `clientmind-web` to the public backend origin, for example `https://clientmind-api.onrender.com`. Trigger a frontend redeploy after changing it because Vite variables are embedded at build time.

## 5. Verify deployment

1. Open `https://YOUR-API.onrender.com/health`; expect `status: ok` and `database: connected`.
2. Open the frontend URL.
3. Use the Demo Workspace button or the documented local demo credentials.
4. Search TCS and confirm records are labeled synthetic.
5. Check Settings for Groq and Hindsight connection status.
6. Add a short test interaction, analyze, confirm and check Memory Timeline for an actual Hindsight retain success.
7. Generate a brief and confirm it succeeds only when Hindsight recall and Groq generation work.

## 6. Database and seed operations

Migrations are committed under `server/prisma/migrations`. Startup applies pending migrations. `npm run seed` is safe to rerun: it checks for existing demo companies, synthetic meetings, requirements, preferences and follow-ups before creating them. When Hindsight credentials are configured, the seed attempts actual retain operations and records their result.

Manual operation from the Render Shell (working directory `server`):

```bash
npx prisma migrate deploy
npm run seed
```

## 7. CORS and health checks

The backend uses `FRONTEND_URL` as an explicit comma-separated origin allowlist. Include the exact static-site URL, without a trailing slash. The Render health check path is `/health`.

## Important

The Blueprint defaults demo seeding off so a known demo account is not created in production. Enable it only on a dedicated judging/demo deployment, set a strong `DEMO_PASSWORD`, then redeploy. The Demo Workspace button is disabled when `DEMO_SEED` is false.

This Blueprint is deployment configuration, not proof of deployment. You must connect the GitHub repository, provide API credentials, provision services and run the verification steps. Render cold starts, service plan limits, Hindsight credits and Groq rate limits may affect the live demo.
