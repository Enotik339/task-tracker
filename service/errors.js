class ValidationError extends Error {
  constructor(code, field, message) {
    super(message);
    this.status = 400;
    this.error = 'ValidationError';
    this.code = code;
    this.details = [{ field, message }];
  }
}

class NotFoundError extends Error {
  constructor() {
    super('Task not found');
    this.status = 404;
    this.error = 'NotFoundError';
    this.code = 'TASK_NOT_FOUND';
    this.details = [];
  }
}

module.exports = { ValidationError, NotFoundError };