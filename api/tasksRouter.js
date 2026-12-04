const express = require('express');

function createTasksRouter(service) {
  const router = express.Router();

  router.post('/', (req, res) => {
    res.status(201).json(service.create(req.body ?? {}));
  });

  router.get('/', (req, res) => {
    res.json(service.getAll());
  });

  router.get('/:id', (req, res) => {
    res.json(service.getById(Number(req.params.id)));
  });

  router.patch('/:id', (req, res) => {
    res.json(service.update(Number(req.params.id), req.body ?? {}));
  });

  router.delete('/:id', (req, res) => {
    service.remove(Number(req.params.id));
    res.status(204).end();
  });

  return router;
}

module.exports = createTasksRouter;