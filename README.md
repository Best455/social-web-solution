# Social Web Solution

A Next.js and PostgreSQL foundation for a multi-tenant social marketing panel. It is intended for genuine campaign, content, design, account-audit, and paid-ad services—not fake engagement, spam, or platform manipulation.

## Run locally

Requirements: Node.js 20+ and PostgreSQL 14+. Copy `.env.example` to `.env`, set a unique admin password and a random 32+ character session secret, then run:

```sh
npm install
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`; admin sign-in is `/control-center/login`. Initial admin email: `cinnocent.me@gmail.com`; set its password using `ADMIN_PASSWORD` before seeding. Never commit `.env`.

## Planned integration points

API provider docs/credentials can be added later. Paystack, external provider orders, wallet top-ups, and automated delivery must be configured and tested before production. Tenant-specific settings should be handled through the tenant dashboard. No secrets belong in Git or chat.

Hosting free tiers can change and are not guaranteed free forever. Local PostgreSQL can run without a subscription. For public deployment, configure HTTPS, backups, rate limits, email delivery, and monitoring.
