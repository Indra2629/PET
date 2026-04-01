# Vercel Deployment Checklist

This project is ready to deploy to Vercel as:

- a static Vite frontend
- a Node serverless API at `/api/*`

## Before You Deploy

You need a production MySQL database that Vercel can reach.

Examples:

- PlanetScale
- Neon with MySQL-compatible endpoint
- Railway MySQL
- Aiven for MySQL
- Hostinger or another hosted MySQL instance with public access rules

Do not use local MySQL values like `localhost` in Vercel.

## Required Environment Variables

Set these in Vercel Project Settings:

- `CLIENT_URL`
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `AUTH_TOKEN_SECRET`

Recommended values:

- `CLIENT_URL=https://your-vercel-domain.vercel.app`
- `DB_PORT=3306`
- `DB_NAME=extrackk_finance`
- `AUTH_TOKEN_SECRET=` a long random secret

## Import The GitHub Repo

1. Open Vercel.
2. Create a new project.
3. Import `Indra2629/PET`.
4. Keep the root directory as the repo root.
5. Add the environment variables above.
6. Deploy.

## After First Deploy

Check these URLs:

- `/`
- `/api/health`

Expected `/api/health` response:

```json
{ "ok": true }
```

## Notes

- The backend creates tables automatically if they do not exist in the configured database.
- New users start with empty data: zero balance, zero budget, no transactions.
- The frontend uses same-origin `/api`, so no extra frontend API base URL is required for the standard Vercel setup.
