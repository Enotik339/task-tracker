const express = require('express');
const { createHash } = require('node:crypto');
const { ValidationError, ConflictError } = require('../service/errors');

const idempotencyCache = new Map();

function fingerprint(body) {
  return createHash('sha256')
    .update(JSON.stringify(body))
    .digest('hex');
}

function createTasksRouter(service) {
  const router = express.Router();

  router.post('/', (req, res, next) => {
    try {
      const key = req.get('Idempotency-Key');

      if (!key || key.length > 100) {
        throw new ValidationError(
          'IDEMPOTENCY_KEY_REQUIRED',
          'Idempotency-Key',
          'A valid Idempotency-Key header is required'
        );
      }

      const body = req.body ?? {};
      const bodyFingerprint = fingerprint(body);
      const cached = idempotencyCache.get(key);

      if (cached) {
        if (cached.fingerprint !== bodyFingerprint) {
          throw new ConflictError('IDEMPOTENCY_KEY_REUSED');
        }

        return res.status(cached.status).json(cached.response);
      }

      const task = service.create(body);

      idempotencyCache.set(key, {
        fingerprint: bodyFingerprint,
        status: 201,
        response: task,
      });

      return res.status(201).json(task);
    } catch (err) {
      return next(err);
    }
  });

  router.get('/', (req, res, next) => {
    try {
      const result = service.getAll();

      if (result.degraded) {
        res.set('X-Degraded-Mode', 'true');
      }

      return res.json(result.tasks);
    } catch (err) {
      return next(err);
    }
  });

  router.get('/:id', (req, res, next) => {
    try {
      return res.json(service.getById(Number(req.params.id)));
    } catch (err) {
      return next(err);
    }
  });

  router.patch('/:id', (req, res, next) => {
    try {
      return res.json(service.update(Number(req.params.id), req.body ?? {}));
    } catch (err) {
      return next(err);
    }
  });

  router.delete('/:id', (req, res, next) => {
    try {
      service.remove(Number(req.params.id));
      return res.status(204).end();
    } catch (err) {
      return next(err);
    }
  });

  return router;
}

module.exports = createTasksRouter;