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

## Test On Phone Or Another Device

1. Make sure your laptop and phone are on the same Wi-Fi network.
2. Start the app with:

```powershell
npm run dev
```

3. In the terminal, note the local network IP shown by Vite or the API server.
4. On your phone, open:

```text
http://YOUR-PC-IP:5173
```

Example:

```text
http://192.168.1.7:5173
```

Notes:

- The frontend now listens on your local network.
- The API also listens on your local network, but in development the frontend proxies `/api` requests for you.
- If the phone cannot connect, allow Node.js through Windows Firewall on Private networks.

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

See the full checklist in [VERCEL_DEPLOYMENT.md](/c:/Users/Indra/Desktop/PFD/VERCEL_DEPLOYMENT.md).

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
