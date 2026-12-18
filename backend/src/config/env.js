import dotenv from 'dotenv';

dotenv.config();

const PLACEHOLDER_KEYS = new Set([
  '',
  'your_gemini_api_key_here',
  'YOUR_GEMINI_API_KEY',
  'REPLACE_ME',
]);

export const config = {
  port: Number(process.env.PORT) || 3001,
  geminiApiKey: (process.env.GEMINI_API_KEY || '').trim(),
  geminiModel: (process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite').trim(),
  corsOrigin: (process.env.CORS_ORIGIN || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
};

export function isGeminiConfigured() {
  return Boolean(
    config.geminiApiKey && !PLACEHOLDER_KEYS.has(config.geminiApiKey)
  );
}
