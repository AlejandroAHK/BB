# AI Order Desk

AI Order Desk is a polished B2B sales-demo for manufacturing and logistics
teams. It demonstrates how repetitive incoming emails and document text can be
turned into structured operational work while keeping an employee in control.

> Demo workflow: incoming text → mock AI processing → extracted data → missing
> fields → suggested reply → human approval → task card.

This repository intentionally ships as a **demo-first MVP**. It does not require
an OpenAI API key, database, authentication, file storage, email account, or
external integration.

## Live demo

[Open AI Order Desk on Vercel](https://ai-order-desk-teal.vercel.app)

## What is included

- B2B landing page with industry-specific positioning, commercial packages, and
  trust messaging
- Operational dashboard with request counts, hours saved, recent activity, and
  workload progress
- Filterable requests inbox for manufacturing and logistics requests
- Clickable request-processing workflow with realistic sample emails
- Structured manufacturing and logistics extraction views
- Missing-information detection and professional reply drafts
- Human approval gate before task creation
- Kanban-style task board
- Settings demo for company profile, templates, processing rules, and required
  fields
- Server-side `POST /api/process-request` route using deterministic mock logic
- Optional future OpenAI adapter with a stable UI data contract

## Tech stack

- Next.js 16 with App Router
- React 19
- TypeScript
- Tailwind CSS
- Lucide icons
- ESLint

## Run locally

Requirements:

- Node.js 20.9 or newer
- npm

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

On Windows PowerShell systems where script execution is restricted, use
`npm.cmd install` and `npm.cmd run dev`.

Useful commands:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | Sales landing page |
| `/dashboard` | Operational overview |
| `/requests` | Filterable incoming request inbox |
| `/process` | Main mock AI processing workflow |
| `/tasks` | Kanban task board |
| `/settings` | Demo workspace settings |
| `/api/process-request` | Server-side mock processing endpoint |

## Environment variables

Copy `.env.example` to `.env.local` only when environment-specific values are
needed.

```env
OPENAI_API_KEY=
NEXT_PUBLIC_APP_NAME=AI Order Desk
```

`OPENAI_API_KEY` is not needed for this MVP. Never commit a real key and never
expose it through a `NEXT_PUBLIC_` variable.

## How the mock AI works

`services/aiProcessor.ts` exports the full processing contract:

- `classifyRequest()`
- `extractManufacturingData()`
- `extractLogisticsData()`
- `detectMissingFields()`
- `generateCustomerReply()`
- `calculateConfidenceScore()`
- `processRequest()`

The service uses deterministic label and keyword parsing. It is intentionally
simple, fast, and predictable for sales demonstrations. Realistic samples live
in `data/demoData.ts`.

The `/process` interface calls `/api/process-request`, so the UI already uses a
server boundary. The mock service can later be replaced without rewriting the
screens.

## Future OpenAI integration

`services/openaiProcessor.ts` contains the future server-only adapter contract.
To enable real AI later:

1. Add the approved OpenAI SDK and keep all calls inside server-only code.
2. Read `OPENAI_API_KEY` from the server environment.
3. Ask the model for strict structured JSON.
4. Validate the returned object before it reaches the UI.
5. Switch the API route from `processRequest()` to the validated real adapter.
6. Add logging, retry, evaluation, redaction, and customer-specific data
   retention controls.

The UI contract remains `ProcessedRequest`, so this migration does not require a
frontend rewrite.

## Vercel deployment

The app is ready for a standard Next.js deployment:

1. Import the repository into Vercel.
2. Keep the framework preset as Next.js.
3. Use `npm run build`.
4. Add `NEXT_PUBLIC_APP_NAME` if a custom app label is desired.
5. Do not add `OPENAI_API_KEY` until the real server-side adapter is enabled.

No database or storage service is required for the demo. All dashboard and task
data is local demo data and resets between sessions.

The current production project is `cls4/ai-order-desk`. Automatic deployments
from GitHub require a GitHub Login Connection in the Vercel account; manual
production deployments continue to work through the Vercel CLI.

## Current MVP boundaries

- No real AI call
- No outbound email
- No persistence
- No authentication or roles
- No drag-and-drop persistence
- No ERP, TMS, CRM, or inbox integration

These are deliberate MVP boundaries, not hidden dependencies. The recommended
next phase is a client-specific pilot around one high-volume workflow.
