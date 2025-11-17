# Frontend - Vite + React + shadcn/ui

This is the frontend application built with Vite, React, TypeScript, and shadcn/ui components.

## Tech Stack

- **Build Tool**: Vite
- **Framework**: React 18 + TypeScript
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Styling**: TailwindCSS
- **Routing**: React Router v7
- **Forms**: React Hook Form + Zod
- **Deployment**: Cloudflare Pages

## Prerequisites

- Node.js (LTS version)
- npm

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy environment file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration.

## Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

## Building

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Testing

```bash
npm test              # Run tests once
npm run test:watch    # Run tests in watch mode
```

## Linting & Type Checking

```bash
npm run lint          # Lint code
npm run typecheck     # Check TypeScript types
```

## Deployment

Deploy to development environment:
```bash
npm run deploy:dev
```

Deploy to production environment:
```bash
npm run deploy:production
```

## Adding shadcn/ui Components

Use the shadcn CLI to add new components:

```bash
npx shadcn@latest add [component-name]
```

For example:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
```

## Environment Variables

Create `.env` files for different environments:

- `.env` - Local development (git-ignored)
- `.env.dev` - Development environment
- `.env.production` - Production environment
- `.env.example` - Example template

Available variables:
- `VITE_API_URL` - Backend API URL
- `VITE_ENVIRONMENT` - Environment name

## Project Structure

```
frontend/
├── src/
│   ├── components/      # React components
│   ├── pages/          # Page components
│   ├── layout/         # Layout components
│   ├── providers/      # Context providers
│   ├── lib/            # Utility functions
│   ├── hooks/          # Custom React hooks
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── router.tsx      # Route configuration
├── public/             # Static assets
├── test/               # Test files
├── .env.example        # Environment template
├── wrangler.toml       # Cloudflare Pages config
├── vite.config.ts      # Vite configuration
├── tailwind.config.ts  # Tailwind configuration
└── package.json
```

## shadcn/ui Components

This project uses shadcn/ui, which provides beautifully designed components built on Radix UI and styled with TailwindCSS. Components are added directly to your codebase, giving you full control and customization.

Configuration is managed via `components.json`.
