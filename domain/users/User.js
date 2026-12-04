class User {
  constructor(id, name, email, role = 'user') {
    if (!email.includes('@')) throw new Error('Некоректний email');
    this.id = id;
    this.name = name;
    this.email = email;
    this.role = role;
    this.isBlocked = false;
  }

  block() {
    this.isBlocked = true;
  }
}

module.exports = User;