# Hindsight implementation

ClientMind AI uses the official Hindsight HTTP API (`https://api.hindsight.ai`) with bearer-key authentication. The API base URL is configurable for a self-hosted deployment.

## Bank isolation

- On account registration, a dedicated bank is provisioned for the workspace when Hindsight credentials are configured.
- The bank ID is stored in `Workspace.hindsightBankId`.
- A workspace with no bank is provisioned lazily when the Hindsight integration is next used and credentials are available.
- A memory is retained with two scope tags: `workspace:<workspace UUID>` and `client:<company UUID>`.
- Recall always supplies both tags and `tags_match: all_strict`. Untagged records and other clients are excluded by Hindsight's strict scope filter. Workspaces also have separate banks.

## What is retained

Confirmed meeting notes, extracted requirements, budgets, timelines, client preferences, products/services, objections, decisions, promises, pending tasks and outcome context. Each retain item includes a source `document_id`, timestamp, contextual text and metadata with workspace/client/meeting IDs and the synthetic-demo marker.

## When retain runs

- Seed process: each synthetic demo interaction is retained when `HINDSIGHT_API_KEY` is configured. Seed records are idempotent in PostgreSQL.
- User-created interaction: only after Groq analysis is reviewed and the user presses Confirm & Save.
- Deal outcome: after the user records a win/loss/pending outcome and strategy.

The application uses synchronous retain (`async: false`) so it can report provider success or failure accurately. Stable document IDs make retries/upserts traceable.

## Recall

Meeting preparation, client Q&A and personalized follow-up generation call `POST /v1/default/banks/{bank_id}/memories/recall`. The query includes the user's request and Hindsight receives the exact workspace/client tags with strict matching. The response is kept distinct from relational records in the orchestration input and returned as memory evidence.

## How memory changes recommendations

Example progression:

1. First meeting records that a client prefers detailed email proposals and phased technical plans.
2. Later brief recall retrieves that preference even if the new meeting prompt does not repeat it.
3. The user records that a proposal using that approach was accepted.
4. The outcome is retained in Hindsight. Later recommendation requests recall both the preference and outcome and Groq is instructed to explain the evidence behind its suggestion.

The Learning History page displays actual stored preferences, outcomes and memory events. Win rate is computed only from explicitly recorded outcomes; it is not a simulated improvement score.

## Honest failure handling

A failed retain produces a `MemoryEvent` with `FAILED`; it is never labelled updated. A missing or unavailable Hindsight service blocks memory-backed brief/ask/follow-up operations with an explicit error. PostgreSQL records remain available, but the UI does not call them Hindsight recall.

## Official API references

- Hindsight API integration: https://docs.hindsight.ai/cloud/api-integration/
- Hindsight HTTP API: https://hindsight.ai/oss/api-reference
- Retain: https://docs.hindsight.ai/cloud/retain/
- Recall: https://docs.hindsight.ai/cloud/recall/
