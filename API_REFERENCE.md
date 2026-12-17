# REST API reference

Base URL: `http://localhost:4000`. All `/api` routes except `/api/auth/*` require `Authorization: Bearer <JWT>`.

## Authentication

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create user, workspace, owner membership and optional Hindsight bank |
| POST | `/api/auth/login` | Authenticate and issue workspace-scoped JWT |
| POST | `/api/auth/demo` | Issue a token for the seeded demo workspace |

## Workspace and company

| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | API and PostgreSQL health |
| GET | `/api/me` | Current user/workspace |
| GET | `/api/dashboard` | Database-derived dashboard metrics |
| GET | `/api/companies?q=` | Search private workspace companies |
| POST | `/api/companies` | Add a company manually |
| GET | `/api/companies/:id` | Company profile, requirements, preferences, meetings, follow-ups, memory events and outcomes |

## Meetings and memory

| Method | Path | Purpose |
|---|---|---|
| POST | `/api/meetings/analyze` | Groq structured extraction; no persistence |
| POST | `/api/meetings` | Confirm and save meeting; then actual Hindsight retain |
| POST | `/api/companies/:id/recall` | Client-scoped Hindsight recall |
| POST | `/api/companies/:id/brief` | Recall memory and generate meeting preparation brief |
| POST | `/api/companies/:id/ask` | Answer a client question using Hindsight + relational records |
| GET | `/api/timeline` | Memory retain/recall event timeline and source meeting references |

## Follow-ups, outcomes and learning

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/followups` | List workspace follow-ups |
| POST | `/api/followups` | Create a follow-up |
| PATCH | `/api/followups/:id` | Mark pending/completed |
| POST | `/api/companies/:id/followup-draft` | Generate personalized email using Hindsight recall + meeting history |
| POST | `/api/companies/:id/outcomes` | Record outcome and retain it in Hindsight |
| GET | `/api/learning` | Learning progression and measured outcome stats |
| GET | `/api/learning/history` | Memory events and outcomes |

## Analytics and integrations

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/insights` | Calculated workspace analytics |
| POST | `/api/insights/generate` | Groq analysis grounded in actual workspace records; persist generated insights |
| GET | `/api/integrations/status` | Hindsight and Groq configuration/connection status |

All record access is scoped to the authenticated workspace. Client-specific Hindsight recall adds both workspace and company tags with `all_strict` matching.
