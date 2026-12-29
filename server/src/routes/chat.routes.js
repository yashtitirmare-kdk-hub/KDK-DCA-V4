import { Router } from 'express';
import { postChat } from '../controllers/chat.controller.js';
import { validateChatRequest } from '../middleware/validation.js';

const router = Router();
router.post('/', validateChatRequest, postChat);
export default router;
