import { config } from '../config/env.js';
import { retrieveKnowledge } from '../services/retrieval.service.js';
import { createGroundedAnswer } from '../services/groq.service.js';

const FALLBACK = "I couldn't find this information in the available KDKCE DCA website content. Please contact the college administration for confirmation.";

export async function postChat(req, res) {
  const { message, history = [] } = req.body;
  const safeHistory = history.slice(-config.maxHistoryMessages).map((item) => ({
    role: item.role,
    content: item.content.slice(0, config.maxMessageChars)
  }));
  const records = retrieveKnowledge(message);

  if (!records.length) {
    return res.json({ success: true, answer: FALLBACK, sources: [] });
  }

  try {
    const context = records.map((record) => `[${record.title}] ${record.content}`).join('\n');
    const answer = await createGroundedAnswer({ question: message, history: safeHistory, context });
    const sources = [...new Map(records.map((record) => [
      `${record.page}#${record.sectionId}`,
      { title: record.title, page: record.page, sectionId: record.sectionId }
    ])).values()];
    return res.json({ success: true, answer, sources });
  } catch (error) {
    const status = error.name === 'TimeoutError' || error.name === 'AbortError' ? 504 : 502;
    return res.status(status).json({
      success: false,
      error: status === 504 ? 'The assistant took too long to respond. Please try again.' : 'The assistant is temporarily unavailable. Please try again.'
    });
  }
}
