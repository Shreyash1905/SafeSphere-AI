import { Router } from 'express';
import { config, isGeminiConfigured } from '../config/env.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    ok: true,
    service: 'safesphere-ai-backend',
    status: 'healthy',
    geminiConfigured: isGeminiConfigured(),
    model: config.geminiModel,
    timestamp: new Date().toISOString(),
  });
});

export default router;
