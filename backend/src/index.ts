import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';

export interface Env {
  ENVIRONMENT: string;
  DB: D1Database;
  CACHE: KVNamespace;
  STORAGE: R2Bucket;
  TASK_QUEUE: Queue;
}

const app = new Hono<{ Bindings: Env }>();

// Middleware
app.use('*', logger());
app.use('*', cors({
  origin: (origin) => {
    // Allow dev and production domains
    const allowedOrigins = [
      'http://localhost:5173',
      'https://dev.project-name.nxty.ai',
      'https://project-name.nxty.ai'
    ];
    return allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
  },
  credentials: true,
}));

// Health check endpoint
app.get('/health', (c) => {
  return c.json({
    status: 'healthy',
    environment: c.env.ENVIRONMENT,
    timestamp: new Date().toISOString()
  });
});

// API routes
app.get('/api/hello', (c) => {
  return c.json({
    message: 'Hello from Cloudflare Workers!',
    environment: c.env.ENVIRONMENT
  });
});

// Example D1 database query
app.get('/api/users', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT * FROM users LIMIT 10').all();
    return c.json({ users: results });
  } catch (error) {
    console.error('Database error:', error);
    return c.json({ error: 'Failed to fetch users' }, 500);
  }
});

// Example KV cache operation
app.get('/api/cache/:key', async (c) => {
  const key = c.req.param('key');
  const value = await c.env.CACHE.get(key);

  if (!value) {
    return c.json({ error: 'Key not found' }, 404);
  }

  return c.json({ key, value });
});

app.post('/api/cache/:key', async (c) => {
  const key = c.req.param('key');
  const body = await c.req.json();

  await c.env.CACHE.put(key, JSON.stringify(body.value));

  return c.json({ success: true, key });
});

// Example queue producer
app.post('/api/tasks', async (c) => {
  const body = await c.req.json();

  await c.env.TASK_QUEUE.send({
    type: 'process_task',
    data: body,
    timestamp: Date.now()
  });

  return c.json({ success: true, message: 'Task queued' });
});

// 404 handler
app.notFound((c) => {
  return c.json({ error: 'Not found' }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error('Unhandled error:', err);

  return c.json({
    error: 'Internal server error',
    message: err.message,
    environment: c.env.ENVIRONMENT
  }, 500);
});

export default app;
