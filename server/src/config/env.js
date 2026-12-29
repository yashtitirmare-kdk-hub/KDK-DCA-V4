import 'dotenv/config';

const required = ['GROQ_API_KEY', 'GROQ_MODEL'];
const missing = required.filter((name) => !process.env[name]?.trim());
if (missing.length) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

const allowedOrigins = (process.env.ALLOWED_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim().replace(/\/$/, ''))
  .filter(Boolean);

export const config = Object.freeze({
  apiKey: process.env.GROQ_API_KEY.trim(),
  model: process.env.GROQ_MODEL.trim(),
  port: Number.parseInt(process.env.PORT || '3001', 10),
  allowedOrigins,
  requestTimeoutMs: 20_000,
  maxMessageChars: 1_200,
  maxHistoryMessages: 8
});

if (!Number.isInteger(config.port) || config.port < 1 || config.port > 65535) {
  throw new Error('PORT must be a valid TCP port.');
}
