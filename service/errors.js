class AppError extends Error {
  constructor(status, error, code, details = [], retryAfter) {
    super(code);
    this.status = status;
    this.error = error;
    this.code = code;
    this.details = details;
    this.retryAfter = retryAfter;
  }
}

class ValidationError extends AppError {
  constructor(code, field, message) {
    super(400, 'ValidationError', code, [{ field, message }]);
  }
}

class NotFoundError extends AppError {
  constructor() {
    super(404, 'NotFoundError', 'TASK_NOT_FOUND');
  }
}

class ConflictError extends AppError {
  constructor(code) {
    super(409, 'ConflictError', code);
  }
}

class ServiceUnavailableError extends AppError {
  constructor(code = 'SERVICE_UNAVAILABLE', retryAfter = 3) {
    super(503, 'ServiceUnavailableError', code, [], retryAfter);
  }
}

module.exports = {
  AppError,
  ValidationError,
  NotFoundError,
  ConflictError,
  ServiceUnavailableError,
};