# Agroexpo

Agroexpo 2.0 — Agritech platform prototype with the AgroExport module.

## Features in this build

- Farmer registry with stable Farmer IDs (for example, F-0001)
- Farmer and district search
- Product inventory and available/reserved quantities
- Export request matching across multiple farmers
- Export readiness scoring
- Logistics overview
- Demo data persistence in browser localStorage

## Run locally

```bash
npm install
npm run dev
```

Build and type-check:

```bash
npm run build
npm run lint
```

## Important scope note

This repository is currently being populated with the demo frontend. Neon PostgreSQL, production authentication, server-side authorization, CSRF protection and server-side rate limiting are not yet implemented in this build. Demo data is not production data.

The sample 100-ton mung bean matching scenario uses demonstration records only.

## Environment and secrets

Never commit real `.env` files, database credentials, JWT secrets, API keys or access tokens. Configure production secrets through the deployment provider's environment-variable settings.
