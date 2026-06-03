This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

```bash
npm install
cp .env.example .env.local   # set MONGODB_URI
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Database setup

MongoDB + Mongoose connection is configured for future API use.

1. Run MongoDB locally (or use Atlas) and set variables in `.env.local` (see `.env.example`).
   - If logs show `querySrv EREFUSED`, your DNS blocks SRV lookups — use the **standard** `mongodb://` URI (not `mongodb+srv://`) from Atlas or `.env.example`.

Server env vars are in `src/lib/config.ts`. Import `config` from `@/lib/config`.

### Logs

Logging uses [Pino](https://getpino.io/). Set `LOG_LEVEL=debug` in `.env.local` for more detail. On server start you should see `Backend runtime ready`. MongoDB logs only on connection errors until you call `connectDB` from an API route.

Connection logic: `src/lib/db/connect.ts`. Import `connectDB` from `@/lib/db` in API routes before using Mongoose models.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
