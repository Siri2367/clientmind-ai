# Testing and QA

## Automated tests

Backend tests use Vitest. The current unit suite covers the Hindsight retain/recall request contract, strict workspace/client tags, provider failure handling, and Groq JSON parsing/provider failure handling.

```bash
cd server
npm install
npm test
npm run build
```

Frontend production build:

```bash
cd client
npm install
npm run build
```

Database checks:

```bash
cd server
npx prisma validate
npx prisma generate
npx prisma migrate deploy
npm run seed
```

The execution environment used to prepare this archive did not have package registry access and dependency installation timed out. Therefore the build/test commands above are included but have not been represented as successfully executed here. Run them in your development environment before judging or deploying.

## Manual end-to-end checklist

| ID | Action | Expected result |
|---|---|---|
| AUTH-01 | Register with valid name/email/password | User, workspace and owner membership created; password bcrypt-hashed |
| AUTH-02 | Register duplicate email | HTTP 409; no duplicate user |
| AUTH-03 | Login with valid credentials | JWT includes user and selected workspace |
| AUTH-04 | Login with invalid password | HTTP 401 |
| AUTH-05 | Call protected endpoint without token | HTTP 401 |
| AUTH-06 | Change workspace ID in JWT/client request | Membership check rejects unauthorized workspace |
| COMPANY-01 | Search `TCS` | Only matching private workspace record appears, marked synthetic |
| COMPANY-02 | Search unknown company | Empty state; no invented private history |
| COMPANY-03 | Add a company manually | Workspace-owned record created |
| MEETING-01 | Analyze a valid transcript | Groq returns structured extraction; no record saved yet |
| MEETING-02 | Analyze with Groq key missing | Visible provider configuration error |
| MEETING-03 | Edit extracted JSON and confirm | Meeting, requirements, preferences and commitments persisted |
| MEETING-04 | Hindsight retain success | Timeline records SUCCESS and provider result |
| MEETING-05 | Hindsight unavailable | Meeting remains in PostgreSQL; timeline records FAILED; no false success |
| MEMORY-01 | Recall TCS | Hindsight recall uses workspace + TCS client tags with `all_strict` |
| MEMORY-02 | Recall another client | No other client's memory is included |
| BRIEF-01 | Generate meeting brief | Requires actual Hindsight recall and Groq generation; evidence included |
| FOLLOWUP-01 | Generate email | Draft grounded in database history and Hindsight recall; not sent automatically |
| FOLLOWUP-02 | Mark complete | Status and completedAt updated; dashboard recalculates |
| OUTCOME-01 | Record WON/LOST | Outcome persisted and retained in Hindsight when configured |
| LEARN-01 | View learning history | Real interactions/preferences/outcomes; no invented percentage |
| INSIGHT-01 | Generate AI insights | Groq analysis saved with evidence from actual workspace records |
| UPLOAD-01 | Upload .txt/.md/.csv/.vtt/.srt <=5 MB | Text loaded into notes field |
| UPLOAD-02 | Upload unsupported or >5 MB | Rejected with clear message |
| DEPLOY-01 | Open `/health` | API and PostgreSQL connection status |

## Security checks

- Create two accounts/workspaces and seed different company records. Verify no cross-workspace search/profile/meeting/follow-up/insight access.
- Use a company ID from another workspace on every `/:id` endpoint; expect 404.
- Verify Groq/Hindsight API keys do not appear in built frontend assets or API responses.
- Verify passwords in PostgreSQL are bcrypt hashes.
- Verify production errors do not return stack traces or raw provider secrets.
- Verify only exact configured frontend origins pass CORS.
