# Vite + shadcn/ui + Cloudflare Template

Full-stack application template with Vite, React, shadcn/ui, and Cloudflare infrastructure.

## Project Structure

```
project-name/
├── frontend/           # Vite + shadCN app
│   ├── src/
│   ├── public/
│   ├── wrangler.toml  # Pages configuration
│   └── package.json
├── backend/            # Cloudflare Workers
│   ├── src/
│   │   ├── workers/   # Individual worker endpoints
│   │   ├── db/        # D1 schema & migrations
│   │   └── utils/
│   ├── wrangler.toml  # Workers configuration
│   └── package.json
├── .github/
│   └── workflows/     # CI/CD pipelines
├── postman/           # API collections
├── tests/             # E2E and integration tests
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   └── load/
└── packages/          # Shared packages (optional)
```

## Tech Stack

### Frontend
- **Build Tool**: Vite (latest stable version)
- **UI Components**: shadcn/ui
- **Framework**: React + TypeScript
- **Deployment**: Cloudflare Pages

### Backend
- **Runtime**: Cloudflare Workers
- **Language**: TypeScript
- **Framework**: Hono
- **API Standards**: RESTful APIs

### Database & Storage
- **Primary Database**: Cloudflare D1 (SQLite) via Drizzle ORM
- **Cache/Session**: Cloudflare KV
- **File Storage**: Cloudflare R2 Buckets
- **Async Processing**: Cloudflare Queues
- **Heavy Compute**: Cloudflare Containers (when needed)

## Prerequisites

- Node.js (LTS version)
- npm
- Cloudflare account
- Wrangler CLI

## Quick Start

### 1. Install Dependencies

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Set Up Cloudflare Resources

Create the necessary Cloudflare resources:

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

Update `backend/wrangler.toml` with the returned IDs.

### 3. Run Database Migrations

```bash
cd backend
npm run db:migrate:dev
```

### 4. Configure Environment Variables

```bash
# Frontend
cd frontend
cp .env.example .env

# Update .env with your configuration
```

### 5. Start Development Servers

**Backend** (Terminal 1):
```bash
cd backend
npm run dev
# Runs on http://localhost:8787
```

**Frontend** (Terminal 2):
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

## Development Workflow

### Branch Strategy
- `main` → Production environment
- `develop` → Development environment
- `feature/*` → Feature branches

### Local Development

1. Developer creates feature branch from `develop`
2. Make changes locally
3. Run tests: `npm test`
4. Create Pull Request to `develop`
5. Auto-deploy to dev environment (GitHub Actions)
6. QA testing on dev environment
7. Merge to `main` for production deployment

## Deployment

### Development Environment

Automatically deployed when pushing to `develop` branch:
- Frontend: `dev.project-name.nxty.ai`
- Backend API: `dev-api.project-name.nxty.ai`

### Production Environment

Automatically deployed when pushing to `main` branch:
- Frontend: `project-name.nxty.ai`
- Backend API: `api.project-name.nxty.ai`

### Manual Deployment

```bash
# Deploy backend to dev
cd backend
npm run deploy:dev

# Deploy backend to production
cd backend
npm run deploy:production

# Deploy frontend to dev
cd frontend
npm run deploy:dev

# Deploy frontend to production
cd frontend
npm run deploy:production
```

## Testing

### Run All Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Integration tests
cd tests
npm run test:integration

# E2E tests
cd tests
npm run test:e2e
```

### Test Coverage

Run with coverage:
```bash
npm run test:coverage
```

Minimum coverage requirement: **70%**

## CI/CD

GitHub Actions workflows automatically:

1. **On PR to develop**:
   - Run linting
   - Run unit tests
   - Type checking
   - Build validation

2. **On push to develop**:
   - Run all tests
   - Deploy to dev environment

3. **On push to main**:
   - Run all tests including E2E
   - Deploy to production

### Required GitHub Secrets

Set these in your GitHub repository settings:

- `CLOUDFLARE_API_TOKEN` - Cloudflare API token with permissions for Workers, Pages, D1, KV, R2, Queues
- `CLOUDFLARE_ACCOUNT_ID` - Your Cloudflare account ID

## Project Documentation

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Testing Guide](tests/README.md)
- [API Collections](postman/README.md)

## Database Management

### Generate Migration

```bash
cd backend
npm run db:generate
```

### Apply Migration

```bash
# Development
npm run db:migrate:dev

# Production
npm run db:migrate:production
```

### Open Drizzle Studio

```bash
cd backend
npm run db:studio
```

## Adding shadcn/ui Components

```bash
cd frontend
npx shadcn@latest add [component-name]
```

Example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
```

## Monitoring & Logging

### Cloudflare Analytics

Monitor in Cloudflare Dashboard:
- Request count
- Error rates
- Latency metrics
- Geographic distribution

### Structured Logging

Use structured JSON logging:

```typescript
console.log(JSON.stringify({
  level: 'info',
  message: 'User created',
  userId: user.id,
  timestamp: new Date().toISOString()
}));
```

## Environment-Specific Configuration

### Frontend

- `.env` - Local development (git-ignored)
- `.env.dev` - Development environment
- `.env.production` - Production environment
- `.env.example` - Template

### Backend

Configuration in `wrangler.toml`:

```toml
[env.dev]
vars = { ENVIRONMENT = "development" }

[env.production]
vars = { ENVIRONMENT = "production" }
```

## Custom Domains

Configure in Cloudflare Dashboard → DNS:

**Development**:
- `dev.project-name.nxty.ai` → Frontend
- `dev-api.project-name.nxty.ai` → Backend

**Production**:
- `project-name.nxty.ai` → Frontend
- `api.project-name.nxty.ai` → Backend

## Troubleshooting

### Common Issues

1. **Wrangler authentication fails**
   ```bash
   wrangler login
   ```

2. **Build fails with missing dependencies**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Database migration fails**
   - Verify database IDs in `wrangler.toml`
   - Check Cloudflare API token permissions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## License

MIT

## Support

For issues and questions, please open a GitHub issue.
