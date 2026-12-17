import { withLogging, parseId, requireAuth } from "./middleware.js";
import { LocalStorageRepo, Task } from "./repo.js";
import { getToken, getCurrentUser } from "./auth.js";

const VALID_PRIORITIES = ["low", "medium", "high"];

export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
  }
}

export class ValidationError extends Error {
  constructor(errors) {
    super(errors.join(", "));
    this.name = "ValidationError";
    this.errors = errors;
  }
}

export class MemoryStorage {
  constructor(initial = []) {
    this.items = [...initial];
    this.nextId = 1;
  }

  find() {
    return [...this.items];
  }

  findOneBy(field, value) {
    return this.items.find((i) => i[field] === value) || null;
  }

  save(item) {
    const saved = { ...item, id: this.nextId++ };
    this.items.push(saved);
    return saved;
  }

  update(id, data) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return null;
    this.items[idx] = { ...this.items[idx], ...data, id };
    return this.items[idx];
  }

  delete(id) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return false;
    this.items.splice(idx, 1);
    return true;
  }
}

export function validateTask(data, isPartial = false) {
  const errors = [];

  if (!isPartial || "title" in data) {
    if (typeof data.title !== "string" || data.title.trim().length < 3) {
      errors.push("Title must be a string of at least 3 characters.");
    }
  }

  if (!isPartial || "priority" in data) {
    if (!VALID_PRIORITIES.includes(data.priority)) {
      errors.push(`Priority must be one of: ${VALID_PRIORITIES.join(", ")}.`);
    }
  }

  return { ok: errors.length === 0, errors };
}

export class TaskService {
  constructor(storage, { maxTasks = 20 } = {}) {
    this.storage = storage;
    this.maxTasks = maxTasks;
  }

  getAll() {
    return this.storage.find();
  }

  getById(id) {
    const numId = parseId(id);
    const task = this.storage.find().find((t) => t.id === numId);
    if (!task) {
      throw new NotFoundError(`Task ${numId} not found`);
    }
    return task;
  }

  tasksOf(userId) {
    return this.storage.find().filter((t) => t.userId === userId);
  }

  add(data) {
    const current = this.storage.find();
    if (current.length >= this.maxTasks) {
      throw new Error(`Maximum limit of ${this.maxTasks} tasks reached`);
    }
    const { ok, errors } = validateTask(data, false);
    if (!ok) {
      throw new ValidationError(errors);
    }
    const currentUser = getCurrentUser();
    const task = new Task({
      title: data.title.trim(),
      priority: data.priority,
      done: Boolean(data.done),
      userId: data.userId ?? (currentUser ? currentUser.id : null)
    });
    return this.storage.save(task);
  }

  update(id, data) {
    const numId = parseId(id);
    const { ok, errors } = validateTask(data, true);
    if (!ok) {
      throw new ValidationError(errors);
    }
    const updated = this.storage.update(numId, data);
    if (!updated) {
      throw new NotFoundError(`Task ${numId} not found`);
    }
    return updated;
  }

  remove(id) {
    const numId = parseId(id);
    const ok = this.storage.delete(numId);
    if (!ok) {
      throw new NotFoundError(`Task ${numId} not found`);
    }
    return true;
  }

  async loadSeed(seedUrl = "./tasks.json") {
    if (this.storage.find().length > 0) return this.storage.find();
    const res = await fetch(seedUrl);
    if (!res.ok) throw new Error("Failed to load seed data");
    const seed = await res.json();
    if (this.storage.find().length > 0) return this.storage.find();
    for (const item of seed) {
      const task = new Task(item);
      this.storage.save(task);
    }
    return this.storage.find();
  }
}

export function wrapService(service) {
  service.getAll = withLogging(service.getAll.bind(service), "getAll");
  service.getById = withLogging(service.getById.bind(service), "getById");
  service.tasksOf = withLogging(service.tasksOf.bind(service), "tasksOf");
  service.add = withLogging(requireAuth(service.add.bind(service), getToken), "add");
  service.update = withLogging(requireAuth(service.update.bind(service), getToken), "update");
  service.remove = withLogging(requireAuth(service.remove.bind(service), getToken), "remove");
  return service;
}

export const defaultTaskService = wrapService(
  new TaskService(new LocalStorageRepo("taskboard.tasks"), { maxTasks: 20 })
);