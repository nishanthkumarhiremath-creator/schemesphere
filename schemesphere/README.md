# SchemeSphere

SchemeSphere is an AI-powered multilingual scheme finder for India. It helps users discover government schemes, private scholarships, grants, fellowships, startup support, subsidies, and health or social welfare benefits with eligibility matching, guarded AI chat, voice input, scam checking, document analysis, comparison, reminders, and admin sync tools.

## Stack

- Next.js 15 App Router, React 18, TypeScript strict mode
- Tailwind CSS, Framer Motion, ShadCN-style components
- Prisma + PostgreSQL
- Clerk-ready authentication hooks
- OpenAI GPT-4o + text-embedding-3-small
- Typesense-ready search
- Google Translate-ready multilingual content
- ElevenLabs-ready TTS with browser speech fallback
- Axios + Cheerio adapters for source sync
- Jest and Playwright tests

## Local Setup

```bash
cd schemesphere
cp .env.example .env.local
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## PostgreSQL

Local Docker example:

```bash
docker run --name schemesphere-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_USER=user -e POSTGRES_DB=schemesphere -p 5432:5432 -d postgres:16
```

Set:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/schemesphere
```

Supabase works too. Use the pooled connection string for deployed apps and the direct connection string for migrations.

## Typesense

Local Docker:

```bash
docker run -p 8108:8108 -v typesense-data:/data typesense/typesense:27.1 --data-dir /data --api-key=xyz --enable-cors
```

Set:

```env
TYPESENSE_HOST=localhost
TYPESENSE_PORT=8108
TYPESENSE_PROTOCOL=http
TYPESENSE_API_KEY=xyz
```

## Data Sync

Run once:

```bash
npm run sync
```

Run as a background cron worker:

```bash
npm run sync -- --watch
```

The sync layer includes adapters for MyScheme, NSP, Buddy4Study, Vidyasaarathi, Startup India, PM-KISAN, AICTE, and state portals. Adapters normalize all sources into the common `Scheme` model and preserve official source links.

## AI Setup

Set these values in `.env.local`:

```env
OPENAI_API_KEY=
OPENAI_CHAT_MODEL=gpt-4o
OPENAI_GUARD_MODEL=gpt-3.5-turbo
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
ELEVENLABS_API_KEY=
ELEVENLABS_VOICE_ID=
GOOGLE_TRANSLATE_API_KEY=
```

The chat API enforces a scheme-only guardrail before the main model is called. Without keys, the app uses deterministic local fallbacks so development still works.

## Clerk

Create a Clerk app and set:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
```

Configure redirect URLs for local and production domains.

## WhatsApp Webhook

For local development:

```bash
ngrok http 3000
```

Configure Meta WhatsApp Cloud API webhook:

```text
https://your-domain/api/whatsapp
```

Set:

```env
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=
```

Supported commands: `/find`, `/eligible`, `/detail`, `/bookmark`.

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
vercel env add DATABASE_URL
vercel env add OPENAI_API_KEY
vercel deploy --prod
```

Use Vercel Cron to call:

```text
POST /api/sync
Header: x-cron-secret=<CRON_SECRET>
```

### Railway

Deploy the background worker with:

```bash
npm install
npm run prisma:generate
npm run sync -- --watch
```

Attach PostgreSQL or set the same database URL used by the web app.

### Upstash Redis

Create a Redis database and set:

```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

## Tests

```bash
npm test
npm run test:e2e
```

Unit tests cover eligibility ranking, scam detection, and adapter normalization. Playwright covers search, eligibility questionnaire, and the chatbot guardrail.

## Safety Disclaimer

SchemeSphere guides users to official sources and does not replace government portals. Users should apply only through official links shown on scheme pages and never pay unofficial agents for guaranteed approvals.
