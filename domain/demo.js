const User = require('./users/User');
const Task = require('./tasks/Task');
const TaskList = require('./tasks/TaskList');
const Notification = require('./notifications/Notification');

const user = new User(1, 'Богдан', 'student@example.com');
const list = new TaskList(user.id);

const first = new Task(1, 'Зробити практичну 3', user.id);
list.addTask(first);
list.addTask(new Task(2, 'Намалювати діаграму', user.id));
first.complete();

const note = new Notification(1, user.id, 'Завдання виконано');
note.markSent();

console.log('Активні завдання:', list.getActive().map((t) => t.title));
console.log('Сповіщення:', note.message);

try {
  new Task(3, '', user.id);
} catch (err) {
  console.log('Помилка:', err.message);
}