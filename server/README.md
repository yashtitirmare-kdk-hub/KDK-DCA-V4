# KDK College Chatbot API

An isolated Node.js/Express API for the static KDK College website. It uses a local, reviewed JSON knowledge base and keyword retrieval before sending a small set of matching records to Groq. It has no external search and does not ingest admission enquiry forms.

## Local setup

Requires Node.js 20 or newer.

```sh
cd chatbot-server
npm install
cp .env.example .env
```

Set `GROQ_API_KEY` in `.env`. `GROQ_MODEL` defaults to `openai/gpt-oss-120b` (a currently documented Groq replacement model; see the model note below). Run:

```sh
npm start
```

The API listens on port 3001 by default. `GET /health` is a basic health check. `POST /api/chat` accepts `{ "message": "...", "history": [] }` and returns an answer with source references.

## Frontend connection

The widget assets are shared by `index.html`, `department.html`, and `admission.html`. Each script tag has a non-secret `data-api-base` value. It currently points to `http://localhost:3001` for local development. Set that value in all three pages to the deployed API origin when deploying the frontend. Add each exact frontend origin to the server's comma-separated `ALLOWED_ORIGIN` setting. Same-origin deployments may use an empty `data-api-base` and a reverse proxy forwarding `/api/chat` to this server.

Serve the pages over HTTP(S), not `file://`, so browser fetch and service-worker behavior are available.

## Knowledge and privacy

`src/knowledge/kdk-knowledge.json` is the sole runtime knowledge source. Only records marked `verified: true` are retrieved. Each record has a stable ID, category, content, source page, and section ID. The source list separates the documented HTML project cards from a slideshow explicitly labeled as a demo preview, and separates placement-record employers from campus-partner entries.

No admission submissions, student phone numbers, or form values are included. The displayed college email is marked unverified because its `mailto:` target conflicts with the visible address; the chatbot does not use it as a verified answer. Placement summaries use the 30 records in `js/placement-achievers.js` only; other placement data is not merged.

## Security and operations

- Keep `.env` local and use deployment secrets for `GROQ_API_KEY`.
- The API restricts cross-origin requests to `ALLOWED_ORIGIN`, limits JSON bodies to 12 KB, validates message/history, and applies 12 requests per minute per IP to `/api/chat`.
- The Groq request has a 20-second timeout and bounded output. User prompts and provider errors are not logged.
- Conversation history is kept in browser memory and only the latest eight prior turns are sent.
- The API does not persist conversation content or cache API results.
- Configure TLS, reverse proxy limits, monitoring, and production rate-limit storage/coordination before scaling to multiple server instances.

## Deployment

Deploy this folder as a separate Node service on a host that supports Node 20+. Install dependencies with `npm ci` after generating/committing the package lock in the implementation environment. Set `GROQ_API_KEY`, `GROQ_MODEL`, `PORT`, and exact `ALLOWED_ORIGIN` values in the host's secret/configuration panel. Point the three frontend `data-api-base` attributes at the service, or use a same-origin reverse proxy. No deployment credentials or hosting account were available in this workspace, so this repository change does not deploy the service.

## Model availability note

Groq's model deprecation page currently says its Llama 3.1 8B and Llama 3.3 70B IDs shut down for free/developer tiers on August 16, 2026, and recommends `openai/gpt-oss-120b` as a replacement for the 70B model. The model is configurable using `GROQ_MODEL`. If the Groq account has enterprise access or the preferred Llama model becomes active again, set the account-supported ID in the server environment; never put it in the frontend.
