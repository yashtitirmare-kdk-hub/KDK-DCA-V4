import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { config } from './config/env.js';
import chatRouter from './routes/chat.routes.js';

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  if (req.path === '/api/chat' || req.path.startsWith('/api/chat/')) {
    res.setHeader('Cache-Control', 'no-store');
  }
  next();
});
app.use((req, res, next) => {
  const origin = req.get('origin');
  if (origin && config.allowedOrigins.includes(origin.replace(/\/$/, ''))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  } else if (origin) {
    return res.status(403).json({ success: false, error: 'Origin not allowed.' });
  }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.use(express.json({ limit: '12kb', strict: true }));
app.use('/api/chat', rateLimit({
  windowMs: 60_000,
  limit: 12,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests. Please wait a moment and try again.' }
}));
app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/api/chat', chatRouter);
app.use((error, _req, res, _next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ success: false, error: 'Request is too large.' });
  }
  return res.status(400).json({ success: false, error: 'Invalid request.' });
});

app.listen(config.port, () => {
  console.log(`KDK chatbot API listening on port ${config.port}`);
});
