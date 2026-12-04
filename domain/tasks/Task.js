class Task {
  constructor(id, title, ownerId) {
    if (!title || !title.trim()) throw new Error('Назва завдання обовʼязкова');
    this.id = id;
    this.title = title.trim();
    this.ownerId = ownerId;
    this.isDone = false;
  }

  rename(title) {
    if (!title || !title.trim()) throw new Error('Назва завдання обовʼязкова');
    this.title = title.trim();
  }

  complete() {
    this.isDone = true;
  }
}

module.exports = Task;