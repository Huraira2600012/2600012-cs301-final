export class User {
  constructor({ id, name, email, passwordHash }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
  }
}

export class Task {
  constructor({ id, title, priority, done = false, createdAt, userId = null }) {
    this.id = id;
    this.title = title;
    this.priority = priority;
    this.done = done;
    this.createdAt = createdAt || new Date().toISOString();
    this.userId = userId;
  }
}

export class LocalStorageRepo {
  constructor(key = "taskboard.tasks") {
    this.key = key;
  }

  _read() {
    const raw = localStorage.getItem(this.key);
    return raw ? JSON.parse(raw) : [];
  }

  _write(items) {
    localStorage.setItem(this.key, JSON.stringify(items));
  }

  find() {
    return this._read();
  }

  findOneBy(field, value) {
    return this._read().find((item) => item[field] === value) || null;
  }

  save(item) {
    const items = this._read();
    const maxId = items.reduce((max, i) => (i.id > max ? i.id : max), 0);
    const saved = { ...item, id: item.id ?? maxId + 1 };
    items.push(saved);
    this._write(items);
    return saved;
  }

  update(id, data) {
    const items = this._read();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    items[idx] = { ...items[idx], ...data, id };
    this._write(items);
    return items[idx];
  }

  delete(id) {
    const items = this._read();
    const idx = items.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    items.splice(idx, 1);
    this._write(items);
    return true;
  }
}