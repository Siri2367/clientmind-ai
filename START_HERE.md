# Start here — ClientMind AI

## Install once

1. Install Node.js 20.19+ (Node 22 recommended).
2. Install PostgreSQL 14+ and create a database named `clientmind`.
3. Open the `clientmind-ai` folder in VS Code.

## Add server settings

1. Open `server/.env.example` and copy it to `server/.env`.
2. Set `DATABASE_URL` to your local PostgreSQL connection string.
3. Keep the local `DEMO_SEED=true` and `DEMO_PASSWORD=Demo@12345` for a local demo.
4. Add your Groq key as `GROQ_API_KEY`.
5. Add your Hindsight Cloud key as `HINDSIGHT_API_KEY`. The current Hindsight Cloud API base is `https://api.hindsight.ai`.
6. Replace `JWT_SECRET` with a random secret of at least 32 characters.

## Start the backend

Open a terminal in `server`:

```bash
npm install
npx prisma generate
npx prisma migrate deploy
npm run seed
npm run dev
```

Keep this terminal running. The API is at `http://localhost:4000`.

## Start the frontend

Open a second terminal in `client`:

```bash
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo

Choose **Enter Demo Workspace** or sign in:

- `demo@clientmind.local`
- Password set in `server/.env` as `DEMO_PASSWORD` (the example is `Demo@12345`).

Search for TCS. All seeded interactions are synthetic examples, not real TCS customer records. Confirm that Hindsight and Groq show as connected on Settings before relying on AI and memory features.

## Before deployment

Read `DEPLOYMENT.md`. Do not copy local demo secrets into GitHub. The Render Blueprint disables demo seeding by default. Enable demo mode only on a dedicated judging deployment and set a private `DEMO_PASSWORD`.
