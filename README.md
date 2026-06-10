# LaunchForge

A production-ready, open-source SaaS starter for teams that want to build product features instead of rebuilding authentication, tenancy, billing, and infrastructure.

## Included

- Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS 4
- Credentials and GitHub OAuth through NextAuth
- PostgreSQL and Prisma 7 with a driver adapter
- Organizations, memberships, invitations, and role-based access control
- Stripe Checkout, customer portal, and subscription webhooks
- Resend transactional email with a development preview fallback
- UploadThing organization-scoped uploads
- Inngest background jobs and scheduled cleanup
- Upstash Redis rate limiting with a local development fallback
- Hashed, organization-scoped API keys and an example authenticated API
- Immutable audit logs
- Environment validation with Zod
- Vitest unit tests, GitHub Actions CI, Docker, and health checks
- Responsive marketing, authentication, onboarding, and dashboard UI

## Quick start

### Requirements

- Node.js 22+
- npm 9+
- Docker, or a PostgreSQL 16+ database

### 1. Install and configure

```bash
npm install
cp .env.example .env
```

Generate a secure authentication secret:

```bash
openssl rand -base64 32
```

### 2. Start PostgreSQL

```bash
docker compose up -d postgres
```

### 3. Create the database

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

### 4. Run the app

```bash
npm run dev
```

Open `http://localhost:3000`.

The seed account is:

```text
Email: demo@launchforge.dev
Password: launchforge123
```

Never use the seed password in production.

## Environment variables

Only PostgreSQL and `AUTH_SECRET` are required for local credentials authentication. Other integrations are optional and expose clear disabled states until configured.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | Session signing secret, at least 32 characters |
| `NEXTAUTH_URL` | Canonical authentication URL |
| `GITHUB_ID`, `GITHUB_SECRET` | GitHub OAuth application |
| `STRIPE_SECRET_KEY` | Stripe server API key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signature secret |
| `STRIPE_PRO_PRICE_ID` | Stripe recurring price |
| `RESEND_API_KEY` | Transactional email |
| `EMAIL_FROM` | Verified sender |
| `UPLOADTHING_TOKEN` | File upload service |
| `UPSTASH_REDIS_REST_URL` | Redis rate-limit endpoint |
| `UPSTASH_REDIS_REST_TOKEN` | Redis rate-limit token |
| `NEXT_PUBLIC_APP_URL` | Public application URL |

## Architecture

```text
src/
├── actions/            # Validated server mutations
├── app/
│   ├── (auth)/         # Sign-in and registration
│   ├── api/            # Auth, billing, uploads, jobs, and public API
│   ├── dashboard/      # Protected organization workspace
│   └── invite/         # Invitation acceptance
├── components/         # Shared UI and client controls
├── jobs/               # Inngest background functions
├── lib/                # Provider wrappers and domain utilities
├── generated/prisma/   # Generated typed database client
└── types/              # Type augmentation
```

Provider-specific code is kept in `src/lib` and API routes. Product code can depend on these small wrappers instead of vendor SDKs directly.

## Roles

| Capability | Owner | Admin | Member | Viewer |
| --- | :---: | :---: | :---: | :---: |
| Delete organization | ✓ | | | |
| Manage billing | ✓ | ✓ | | |
| Manage members | ✓ | ✓ | | |
| Create and edit projects | ✓ | ✓ | ✓ | |
| Read audit log | ✓ | ✓ | | |

Use `can()` and `atLeast()` from `src/lib/permissions.ts` for server-side checks. UI hiding is not authorization.

## Stripe setup

1. Create a recurring product and price.
2. Add the secret key and price ID to `.env`.
3. Forward webhook events in development:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

4. Add the printed webhook secret to `STRIPE_WEBHOOK_SECRET`.

Subscription changes are synchronized from Stripe. Do not grant paid access based only on a successful Checkout redirect.

## API keys

Generated keys use the `lf_` prefix. Only a SHA-256 hash is stored. The example endpoint is:

```bash
curl http://localhost:3000/api/v1/me \
  -H "Authorization: Bearer lf_your_key"
```

The key-creation flow displays the secret once and stores only its SHA-256 hash.

## Verification

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment

The app supports any Node.js host with PostgreSQL. The included Dockerfile uses Next.js standalone output.

Before production:

- Replace all local secrets.
- Configure OAuth callback URLs.
- Register Stripe and Inngest webhooks.
- Verify the Resend sender domain.
- Configure UploadThing and Upstash.
- Run `npm run db:deploy`.
- Review retention and privacy requirements for audit logs.

## Contributing

Issues and pull requests are welcome. Keep modules replaceable, tenancy checks server-side, and integrations optional for local development.

## License

MIT
