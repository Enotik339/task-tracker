const test = require('node:test');
const assert = require('node:assert');
const createTaskService = require('./taskService');

const fakeRepository = {
  create: (task) => ({ id: 1, ...task }),
};

test('створює завдання з коректною назвою', () => {
  const service = createTaskService(fakeRepository);
  const task = service.create({ title: '  Купити молоко  ' });
  assert.strictEqual(task.title, 'Купити молоко');
  assert.strictEqual(task.isDone, false);
});

test('повертає помилку, якщо назви немає', () => {
  const service = createTaskService(fakeRepository);
  assert.throws(() => service.create({}), { code: 'TITLE_REQUIRED' });
});