class TaskList {
  constructor(ownerId) {
    this.ownerId = ownerId;
    this.tasks = [];
  }

  addTask(task) {
    if (task.ownerId !== this.ownerId) throw new Error('Це завдання іншого користувача');
    this.tasks.push(task);
  }

  getActive() {
    return this.tasks.filter((task) => !task.isDone);
  }
}

module.exports = TaskList;