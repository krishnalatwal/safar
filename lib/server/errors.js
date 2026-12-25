// Structured API errors — one shape for every failure response.
// { error: { code, message, fields? } }
export class ApiError extends Error {
  constructor(status, code, message, fields) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export const badRequest = (message, fields) =>
  new ApiError(400, 'VALIDATION_ERROR', message, fields);
export const notFound = (message) => new ApiError(404, 'NOT_FOUND', message);
export const conflict = (message) => new ApiError(409, 'CONFLICT', message);
export const tooMany = () =>
  new ApiError(429, 'RATE_LIMITED', 'Too many requests. Please try again shortly.');

export function sendError(res, err) {
  if (err instanceof ApiError) {
    return res.status(err.status).json({
      error: { code: err.code, message: err.message, ...(err.fields ? { fields: err.fields } : {}) },
    });
  }
  console.error('Unhandled API error:', err);
  return res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Something went wrong. Please try again.' },
  });
}
