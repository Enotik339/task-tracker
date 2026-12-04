function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'ValidationError', code: 'INVALID_JSON', details: [] });
  }
  if (err.status && err.code) {
    return res.status(err.status).json({ error: err.error, code: err.code, details: err.details });
  }
  console.error(err);
  res.status(500).json({ error: 'InternalError', code: 'INTERNAL_ERROR', details: [] });
}

module.exports = errorHandler;