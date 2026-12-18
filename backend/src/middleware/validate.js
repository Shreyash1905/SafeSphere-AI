export const LIMITS = {
  CHAT_MESSAGE_MAX: 2000,
  CHAT_HISTORY_MAX_ITEMS: 20,
  CHAT_HISTORY_ITEM_MAX: 4000,
  ANALYZE_CONTENT_MIN: 5,
  ANALYZE_CONTENT_MAX: 4000,
};

const VALID_ROLES = new Set(['user', 'assistant']);
const VALID_STYLES = new Set(['concise', 'detailed']);
const VALID_SOURCE_TYPES = new Set([
  'dm',
  'email',
  'sms',
  'comment',
  'url',
  'other',
]);

function validationError(res, message, details = null) {
  return res.status(400).json({
    ok: false,
    error: {
      code: 'VALIDATION_ERROR',
      message,
      ...(details ? { details } : {}),
    },
  });
}

export function validateChatRequest(req, res, next) {
  const { message, history, responseStyle } = req.body || {};

  if (typeof message !== 'string') {
    return validationError(res, 'Message must be a text string.');
  }

  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return validationError(res, 'Please enter a message before sending.');
  }

  if (trimmedMessage.length > LIMITS.CHAT_MESSAGE_MAX) {
    return validationError(
      res,
      `Message is too long (maximum ${LIMITS.CHAT_MESSAGE_MAX} characters).`
    );
  }

  let normalizedHistory = [];
  if (history !== undefined) {
    if (!Array.isArray(history)) {
      return validationError(res, 'Conversation history must be an array.');
    }

    normalizedHistory = history
      .slice(-LIMITS.CHAT_HISTORY_MAX_ITEMS)
      .filter(
        (item) =>
          item &&
          typeof item === 'object' &&
          VALID_ROLES.has(item.role) &&
          typeof item.content === 'string' &&
          item.content.trim().length > 0
      )
      .map((item) => ({
        role: item.role,
        content: item.content.trim().slice(0, LIMITS.CHAT_HISTORY_ITEM_MAX),
      }));
  }

  const normalizedStyle = VALID_STYLES.has(responseStyle)
    ? responseStyle
    : 'concise';

  req.validatedBody = {
    message: trimmedMessage,
    history: normalizedHistory,
    responseStyle: normalizedStyle,
  };

  return next();
}

export function validateAnalyzeRequest(req, res, next) {
  const { content, sourceType } = req.body || {};

  if (typeof content !== 'string') {
    return validationError(res, 'Message or URL content must be text.');
  }

  const trimmedContent = content.trim();
  if (trimmedContent.length < LIMITS.ANALYZE_CONTENT_MIN) {
    return validationError(
      res,
      `Please enter at least ${LIMITS.ANALYZE_CONTENT_MIN} characters to analyze.`
    );
  }

  if (trimmedContent.length > LIMITS.ANALYZE_CONTENT_MAX) {
    return validationError(
      res,
      `Submitted content exceeds the ${LIMITS.ANALYZE_CONTENT_MAX}-character limit.`
    );
  }

  const normalizedSource = VALID_SOURCE_TYPES.has(sourceType)
    ? sourceType
    : 'other';

  req.validatedBody = {
    content: trimmedContent,
    sourceType: normalizedSource,
  };

  return next();
}
