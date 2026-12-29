import { config } from '../config/env.js';

export function validateChatRequest(req, res, next) {
  const { message, history } = req.body || {};
  if (typeof message !== 'string' || !message.trim() || message.length > config.maxMessageChars) {
    return res.status(400).json({ success: false, error: `Message must be 1–${config.maxMessageChars} characters.` });
  }
  if (history !== undefined && (!Array.isArray(history) || history.length > 20 || history.some((item) =>
    !item || !['user', 'assistant'].includes(item.role) || typeof item.content !== 'string' || item.content.length > config.maxMessageChars
  ))) {
    return res.status(400).json({ success: false, error: 'Conversation history is invalid.' });
  }
  req.body.message = message.trim();
  next();
}
