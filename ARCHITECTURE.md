# Architecture

## System context

```text
React + Vite browser
   | HTTPS + Bearer JWT
   v
Express /api (workspace authorization, validation, rate limits)
   |                     |                         |
   v                     v                         v
PostgreSQL/Prisma      Groq API                Hindsight API
source of truth        extraction +           workspace memory bank
users, companies,      generation             retain + tagged recall
meetings, outcomes
```

## Boundaries

- The browser stores only the signed JWT. Groq and Hindsight credentials never leave the backend.
- JWTs contain both user ID and selected workspace ID. Every protected request re-checks the matching `WorkspaceMember` row.
- Every client-facing query includes `workspaceId`; company records are only accessed after a server-side ownership lookup.
- Each workspace has a separate Hindsight bank. Memory retain adds `workspace:<uuid>` and `client:<uuid>` tags. Recall uses both tags with `tags_match: all_strict`.
- PostgreSQL is the source of truth for application entities. Hindsight is the semantic long-term memory and recall layer, not a substitute for relational persistence.
- A meeting is committed to PostgreSQL before its Hindsight retain is attempted. The response and Memory Timeline explicitly show `SUCCESS` or `FAILED`; no false success is displayed.

## Data model

`User` → `WorkspaceMember` → `Workspace` → `Company` → `Meeting` → `Commitment`.

Workspace-owned supporting records: `FollowUp`, `MemoryEvent`, `ClientRequirement`, `ClientPreference`, `DealOutcome`, `AiInsight`, `AuditLog`.

UUID primary keys, unique user email, unique workspace/company name, foreign keys, cascading cleanup, and workspace-scoped indexes are defined in `server/prisma/schema.prisma` and the initial SQL migration.

## AI orchestration

1. Groq extracts structured fields from meeting notes. The user can edit the result.
2. On explicit confirmation, PostgreSQL stores the interaction and normalized requirements/preferences/commitments.
3. Hindsight synchronous retain stores the source interaction with stable `document_id`, timestamp, tags and metadata.
4. Meeting brief, ask-client and personalized follow-up flows first recall Hindsight using strict client/workspace tags, then pass the returned evidence plus authorized relational records to Groq.
5. Deal outcomes are saved to PostgreSQL and retained in Hindsight so later recall can condition recommendations on recorded wins/losses.

## Trust and failure model

- Zod validation runs at API boundaries.
- Passwords use bcrypt (12 rounds); JWT expiry is 12 hours.
- Helmet, explicit CORS allowlist, JSON body limit and rate limiting are enabled.
- Errors avoid leaking provider credentials and production stack traces.
- External provider errors remain visible and auditable.
- Synthetic demo interactions are labeled at the company and meeting levels and are identified in the retained memory content.
