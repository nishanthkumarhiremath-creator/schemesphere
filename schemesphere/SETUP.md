# SETUP

## 1. Install

```bash
cd schemesphere
cp .env.example .env.local
npm install
```

## 2. Start PostgreSQL

```bash
docker run --name schemesphere-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_USER=user -e POSTGRES_DB=schemesphere -p 5432:5432 -d postgres:16
```

Put this in `.env.local`:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/schemesphere
```

## 3. Start Typesense

```bash
docker run -p 8108:8108 -v typesense-data:/data typesense/typesense:27.1 --data-dir /data --api-key=xyz --enable-cors
```

Put this in `.env.local`:

```env
TYPESENSE_HOST=localhost
TYPESENSE_PORT=8108
TYPESENSE_PROTOCOL=http
TYPESENSE_API_KEY=xyz
```

## 4. Configure required env vars

Fill these in `.env.local` as available:

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
OPENAI_API_KEY=
ELEVENLABS_API_KEY=
ELEVENLABS_VOICE_ID=
GOOGLE_TRANSLATE_API_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=
CRON_SECRET=local-secret
```

The app runs without AI keys using safe local fallbacks.

## 5. Migrate and seed

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:seed
```

## 6. Run

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 7. Manual sync

```bash
npm run sync
```

## 8. Background sync worker

```bash
npm run sync -- --watch
```

## 9. Generate embeddings

```bash
npm run embeddings
```

## 10. Test

```bash
npm test
npm run test:e2e
```

## 11. Deploy to Vercel

```bash
npm i -g vercel
vercel
vercel env add DATABASE_URL
vercel env add OPENAI_API_KEY
vercel env add TYPESENSE_HOST
vercel env add TYPESENSE_API_KEY
vercel deploy --prod
```

Add a Vercel Cron job:

```text
POST https://your-domain.com/api/sync
x-cron-secret: <CRON_SECRET>
```

## 12. Deploy background jobs to Railway

```bash
railway login
railway init
railway variables set DATABASE_URL=<your_database_url>
railway variables set OPENAI_API_KEY=<your_openai_key>
railway up
```

Set the Railway start command:

```bash
npm run sync -- --watch
```

## 13. Configure WhatsApp webhook

Local webhook with ngrok:

```bash
ngrok http 3000
```

Webhook URL:

```text
https://your-ngrok-url.ngrok-free.app/api/whatsapp
```

Production webhook:

```text
https://your-vercel-domain.com/api/whatsapp
```
