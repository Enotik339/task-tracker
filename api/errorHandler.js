function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: 'ValidationError',
      code: 'INVALID_JSON',
      details: [],
      requestId: req.requestId,
    });
  }

  const status = Number.isInteger(err.status) ? err.status : 500;

  if (status === 500) {
    console.error({
      requestId: req.requestId,
      message: err.message,
      stack: err.stack,
    });
  }

  if (err.retryAfter) {
    res.set('Retry-After', String(err.retryAfter));
  }

  return res.status(status).json({
    error: err.error || 'InternalError',
    code: err.code || 'INTERNAL_ERROR',
    details: Array.isArray(err.details) ? err.details : [],
    requestId: req.requestId,
  });
}

module.exports = errorHandler;