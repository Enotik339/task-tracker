const Task = require('../domain/tasks/Task');
const { ValidationError, NotFoundError } = require('./errors');

const DEFAULT_OWNER_ID = 1;

function checkTitle(title) {
  if (typeof title !== 'string' || !title.trim()) {
    throw new ValidationError('TITLE_REQUIRED', 'title', 'Title is required');
  }
}

function createTaskService(repository) {
    let lastSuccessfulList = [];

  function getById(id) {
    const task = repository.findById(id);
    if (!task) throw new NotFoundError();
    return task;
  }
  
  return {
    getAll() {
        try {
            lastSuccessfulList = repository.findAll();
            return { tasks: lastSuccessfulList, degraded: false };
            } catch {
            return { tasks: lastSuccessfulList, degraded: true };
        }
    },
    getById,

    create(dto) {
      checkTitle(dto.title);
      const task = new Task(null, dto.title, DEFAULT_OWNER_ID);
      const now = new Date().toISOString();
      return repository.create({ title: task.title, isDone: task.isDone, createdAt: now, updatedAt: now });
    },

    update(id, dto) {
      const current = getById(id);
      if (dto.title === undefined && dto.isDone === undefined) {
        throw new ValidationError('EMPTY_UPDATE', 'body', 'Nothing to update');
      }
      const task = new Task(current.id, current.title, DEFAULT_OWNER_ID);
      task.isDone = current.isDone;
      if (dto.title !== undefined) {
        checkTitle(dto.title);
        task.rename(dto.title);
      }
      if (dto.isDone !== undefined) {
        if (typeof dto.isDone !== 'boolean') {
          throw new ValidationError('IS_DONE_INVALID', 'isDone', 'isDone must be boolean');
        }
        task.isDone = dto.isDone;
      }
      return repository.update({ ...current, title: task.title, isDone: task.isDone, updatedAt: new Date().toISOString() });
    },

    remove(id) {
      if (!repository.remove(id)) throw new NotFoundError();
    },
  };
}

module.exports = createTaskService;