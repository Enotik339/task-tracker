class Notification {
  constructor(id, recipientId, message) {
    this.id = id;
    this.recipientId = recipientId;
    this.message = message;
    this.sentAt = null;
  }

  markSent() {
    this.sentAt = new Date();
  }
}

module.exports = Notification;