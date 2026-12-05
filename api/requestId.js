const { randomUUID } = require('node:crypto');

function requestId(req, res, next) {
  const incomingId = req.get('X-Request-Id');

  const isValid =
    typeof incomingId === 'string' &&
    /^[a-zA-Z0-9._:-]{1,100}$/.test(incomingId);

  req.requestId = isValid ? incomingId : randomUUID();
  res.set('X-Request-Id', req.requestId);

  next();
}

module.exports = requestId;