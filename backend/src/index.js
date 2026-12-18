import express from 'express';
import cors from 'cors';
import { config, isGeminiConfigured } from './config/env.js';
import { createRateLimiter } from './middleware/rateLimiter.js';
import healthRouter from './routes/health.js';
import chatRouter from './routes/chat.js';
import analyzeRouter from './routes/analyze.js';

const app = express();

app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || config.corsOrigin.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS policy.'));
    },
    methods: ['GET', 'POST'],
  })
);

app.use(express.json({ limit: '32kb' }));

const generalLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 120,
});

const aiLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 25,
  message:
    'Too many AI requests in a short time. Please wait a few seconds before trying again.',
});

app.use('/api', generalLimiter);
app.use('/api/health', healthRouter);
app.use('/api/chat', aiLimiter, chatRouter);
app.use('/api/analyze-message', aiLimiter, analyzeRouter);

app.use((_req, res) => {
  res.status(404).json({
    ok: false,
    error: {
      code: 'NOT_FOUND',
      message: 'API endpoint not found.',
    },
  });
});

app.use((err, _req, res, _next) => {
  if (err?.type === 'entity.too.large') {
    return res.status(413).json({
      ok: false,
      error: {
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Request body exceeds the allowed size limit.',
      },
    });
  }

  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({
      ok: false,
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body.',
      },
    });
  }

  if (err?.message === 'Origin not allowed by CORS policy.') {
    return res.status(403).json({
      ok: false,
      error: {
        code: 'CORS_FORBIDDEN',
        message: 'Origin not allowed.',
      },
    });
  }

  const statusCode = Number(err?.statusCode) || 500;
  const code = err?.code || 'INTERNAL_ERROR';
  const message =
    statusCode >= 500 && !err?.code
      ? 'An unexpected server error occurred.'
      : err?.message || 'Request failed.';

  // Log operational error codes without logging user message contents.
  console.error(`[SafeSphere API] ${statusCode} ${code}`);

  return res.status(statusCode).json({
    ok: false,
    error: {
      code,
      message,
    },
  });
});

app.listen(config.port, () => {
  console.log(
    `SafeSphere AI backend listening on http://localhost:${config.port} (Gemini configured: ${isGeminiConfigured()})`
  );
});
