# ClientMind AI

**Remember. Recommend. Grow.**

ClientMind AI is a Deal Intelligence and Meeting Preparation Agent for sales and client-success teams. It captures meeting interactions, extracts requirements with Groq, retains confirmed interaction records in Hindsight, recalls client-scoped memories, and uses previous outcomes to personalize future meeting briefs and follow-ups.

## Core workflow

1. Sign in or enter the seeded Demo Workspace.
2. Search for TCS or another workspace company.
3. Review saved requirements, preferences, meetings and commitments.
4. Add/paste a meeting transcript or upload a text transcript (`.txt`, `.md`, `.csv`, `.vtt`, `.srt`, max 5 MB).
5. Analyze with Groq and edit the extracted JSON.
6. Confirm the interaction. PostgreSQL stores the record; Hindsight performs a synchronous retain using a stable document ID and workspace/client tags.
7. Inspect the memory event and source interaction in Memory Timeline.
8. Generate a meeting brief or ask a client-specific question. The application performs a strict Hindsight recall and combines the result with workspace-authorized PostgreSQL records before calling Groq.
9. Record the deal outcome. The outcome is retained in Hindsight and informs later recommendations.

## Stack

- Frontend: React, TypeScript, Vite, React Router, Lucide
- Backend: Node.js, Express, TypeScript, Zod
- Database: PostgreSQL + Prisma migrations
- LLM: Groq Chat Completions API (configurable model)
- Long-term memory: Hindsight HTTP API
- Deployment: Render Static Site + Render Web Service + Render PostgreSQL

## Local setup

Requirements: Node.js 20+, PostgreSQL 14+, npm.

```bash
# 1. Backend
cd server
cp .env.example .env
# Set DATABASE_URL and a 32+ character JWT_SECRET.
npm install
npx prisma generate
npx prisma migrate deploy
npm run seed
npm run dev

# 2. Frontend, in a second terminal
cd client
cp .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`. The API runs on `http://localhost:4000`.

### Demo login

- Email: `demo@clientmind.local`
- Password: `Demo@12345`

The demo workspace uses synthetic data. Do not interpret synthetic interactions, budgets or requirements as real statements by TCS, Infosys or Zoho. Change/remove demo credentials before exposing a production deployment.

## Required environment variables

See `server/.env.example` and `client/.env.example`. Groq and Hindsight keys are server-side only. For full AI and memory workflows, configure both `GROQ_API_KEY` and `HINDSIGHT_API_KEY`. Each workspace receives its own Hindsight bank; within the bank, every memory is tagged with exact workspace and client identifiers.

## Project documentation

- `ARCHITECTURE.md` — components, trust boundaries and data flow
- `HINDSIGHT_IMPLEMENTATION.md` — actual retain/recall contracts and isolation
- `API_REFERENCE.md` — REST endpoint reference
- `DEPLOYMENT.md` — Render deployment
- `TESTING.md` — automated and manual verification
- `DEMO_GUIDE.md` — 60-second judging walkthrough
- `HACKATHON_SUBMISSION_CHECKLIST.md` — submission and content deliverables

## Important operational notes

- Hindsight is a required runtime dependency for memory-backed brief, ask and personalized follow-up generation. If it is unavailable, the API returns a visible error; it never labels PostgreSQL data as Hindsight recall.
- Groq failures are returned as errors. There are no fake AI answers.
- Company search only returns private workspace records. A company name alone never establishes a client relationship. Add unknown companies manually; public company research is not represented as client history.
- `GET /health` checks the API and PostgreSQL connection.
- `render.yaml` provisions the services, but secrets and final service URLs must be configured in Render. No deployment is claimed until it is performed and verified.
.
