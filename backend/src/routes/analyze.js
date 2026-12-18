import { Router } from 'express';
import { validateAnalyzeRequest } from '../middleware/validate.js';
import { analyzeSuspiciousMessage } from '../services/gemini.js';

const router = Router();

router.post('/', validateAnalyzeRequest, async (req, res, next) => {
  try {
    const analysis = await analyzeSuspiciousMessage(req.validatedBody);
    return res.json({
      ok: true,
      data: {
        ...analysis,
        analyzedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
