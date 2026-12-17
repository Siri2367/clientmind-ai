# 60-second judging demo

**Story:** A sales representative is preparing for another conversation with TCS. They should not have to reread every old meeting note. ClientMind remembers the history and recommends a next step based on the client's actual preferences and recorded outcomes.

## Before the demo

- Set `GROQ_API_KEY`, `HINDSIGHT_API_KEY` and `HINDSIGHT_BASE_URL` on the backend.
- Run migrations and `npm run seed`. Confirm Hindsight seed retains are marked SUCCESS.
- Sign in to the Demo Workspace. Clearly state that all seeded client history is synthetic and is not an actual TCS relationship.

## Live walkthrough

**0–10 seconds — Problem**
Open Dashboard and explain that client context gets lost across meetings, objections and follow-ups.

**10–20 seconds — Recall**
Search TCS and open its profile. Show the synthetic cloud-security requirement, ₹50 lakh indicative demo budget, 30-day timeline and email preference.

**20–32 seconds — Learn**
Open Add Meeting Notes. Enter: "TCS reiterated the cloud security requirement, prefers a detailed email proposal, and asked for the three-phase plan by next Friday." Analyze, review and confirm. Point out that PostgreSQL saves the meeting and the actual Hindsight retain runs synchronously.

**32–42 seconds — Inspect memory**
Open Memory Timeline. Show the retain event status and its source meeting. Explain the workspace and client tags used to isolate the memory.

**42–53 seconds — Personalized preparation**
Return to TCS and generate the meeting brief or ask: "What communication style does this client prefer and what is still pending?" Show the returned Hindsight evidence and personalized recommendation.

**53–60 seconds — Outcome learning**
Record the outcome and strategy. Explain that the outcome is retained and can influence later recommendations; Learning History shows only real recorded interactions and outcomes.

## Judge explanation

- **Innovation (30%)** — Deal intelligence across a full relationship lifecycle, not a generic chatbot.
- **Hindsight Memory (25%)** — Persistent retain and strict client-scoped recall are visible; outcome feedback changes later recommendations.
- **Technical Implementation (20%)** — React/TypeScript, Express, PostgreSQL, migrations, secure workspace checks, Groq and Hindsight APIs.
- **User Experience (15%)** — Guided search → note → confirmation → memory timeline → meeting brief flow.
- **Real-world Impact (10%)** — Reduces preparation effort and helps teams follow through on client commitments.

Do not claim the demo is live-connected unless the Hindsight and Groq status checks pass immediately before presenting.
