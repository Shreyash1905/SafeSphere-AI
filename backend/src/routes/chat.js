import { Router } from 'express';
import { validateChatRequest } from '../middleware/validate.js';
import { generateChatReply } from '../services/gemini.js';

const router = Router();

router.post('/', validateChatRequest, async (req, res, next) => {
  try {
    const result = await generateChatReply(req.validatedBody);
    return res.json({
      ok: true,
      data: {
        reply: result.reply,
        model: result.model,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
