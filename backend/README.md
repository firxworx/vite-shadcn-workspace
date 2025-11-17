# Backend API - Cloudflare Workers

This is the backend API built with Cloudflare Workers, Hono framework, and Drizzle ORM.

## Tech Stack

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Database**: Cloudflare D1 (SQLite)
- **ORM**: Drizzle
- **Cache**: Cloudflare KV
- **Storage**: Cloudflare R2
- **Queues**: Cloudflare Queues

## Prerequisites

- Node.js (LTS version)
- npm or pnpm
- Cloudflare account
- Wrangler CLI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create Cloudflare resources:

```bash
# Create D1 databases
wrangler d1 create project-name-dev
wrangler d1 create project-name

# Create KV namespaces
wrangler kv:namespace create "CACHE" --env=dev
wrangler kv:namespace create "CACHE" --env=production

# Create R2 buckets
wrangler r2 bucket create project-name-dev
wrangler r2 bucket create project-name

# Create queues
wrangler queues create project-name-tasks-dev
wrangler queues create project-name-tasks
```

3. Update `wrangler.toml` with the IDs returned from the commands above.

4. Run migrations:

```bash
# Development
npm run db:migrate:dev

# Production
npm run db:migrate:production
```

## Development

Start the local development server:

```bash
npm run dev
```

The API will be available at `http://localhost:8787`.

## Database Migrations

Generate new migration:
```bash
npm run db:generate
```

Apply migrations:
```bash
npm run db:migrate:dev       # for development
npm run db:migrate:production # for production
```

Open Drizzle Studio:
```bash
npm run db:studio
```

## Testing

```bash
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run with coverage
```

## Deployment

Deploy to development:
```bash
npm run deploy:dev
```

Deploy to production:
```bash
npm run deploy:production
```

## Environment Variables

Configure in `wrangler.toml`:

- `ENVIRONMENT`: development | production

## API Endpoints

- `GET /health` - Health check
- `GET /api/hello` - Hello world
- `GET /api/users` - Get users
- `GET /api/cache/:key` - Get cached value
- `POST /api/cache/:key` - Set cached value
- `POST /api/tasks` - Queue a task

## Project Structure

```
backend/
├── src/
│   ├── workers/          # Individual worker endpoints
│   │   └── queue-consumer.ts
│   ├── db/               # Database schema & migrations
│   │   ├── schema.ts
│   │   ├── client.ts
│   │   └── migrations/
│   ├── utils/            # Utility functions
│   └── index.ts          # Main worker entry
├── wrangler.toml         # Cloudflare configuration
├── drizzle.config.ts     # Drizzle configuration
├── package.json
└── tsconfig.json
```
