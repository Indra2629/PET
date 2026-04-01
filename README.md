# Extrackk

Extrackk is a React + Vite personal finance dashboard backed by a MySQL API.

## Stack

- React + Vite
- Tailwind CSS
- Recharts
- Express
- MySQL

## Setup

1. Copy `.env.example` to `.env`
2. Create your MySQL database using [server/schema.sql](/c:/Users/Indra/Desktop/PFD/server/schema.sql)
3. Update the database credentials in `.env`
4. Install packages:

```powershell
npm install
```

## Run

Start both the frontend and backend:

```powershell
npm run dev
```

Frontend:
- `http://localhost:5173`

API:
- `http://localhost:3001`

## Available scripts

```powershell
npm run dev
npm run dev:client
npm run dev:server
npm run build
npm run lint
```

## Notes

- The app now loads transactions, profile, and budget data from MySQL.
- New accounts start with `0` balance, `0` budget, and no transactions.
- Authentication is backend-backed. Users must register with email and password before they can sign in.
- Logout no longer clears saved finance data.
- Theme/auth remain lightweight client-side state for the current app flow.

## Vercel Deployment

This repo includes [vercel.json](/c:/Users/Indra/Desktop/PFD/vercel.json) and [api/index.js](/c:/Users/Indra/Desktop/PFD/api/index.js) so the React app and API can be deployed together on Vercel.

Required production environment variables:

- `CLIENT_URL`
- `DB_HOST`
- `DB_PORT`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `AUTH_TOKEN_SECRET`

Important:

- Vercel cannot use your local `localhost` MySQL server in production.
- You need a managed MySQL database that is reachable from Vercel, then set the production values in the Vercel project before deploying.
