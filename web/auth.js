import { LocalStorageRepo, User } from "./repo.js";

const TOKEN_KEY = "taskboard.token";
const usersRepo = new LocalStorageRepo("taskboard.users");

export class AuthError extends Error {
  constructor(message) {
    super(message);
    this.name = "AuthError";
  }
}

export async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function getToken() {
  const raw = localStorage.getItem(TOKEN_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function getCurrentUser() {
  const token = getToken();
  if (!token || Date.now() > token.expiresAt) return null;
  return usersRepo.findOneBy("id", token.userId) || null;
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function register(name, email, password) {
  if (usersRepo.findOneBy("email", email)) {
    throw new AuthError("Email already registered");
  }
  const passwordHash = await hashPassword(password);
  const user = new User({ name, email, passwordHash });
  return usersRepo.save(user);
}

export async function login(email, password) {
  const user = usersRepo.findOneBy("email", email);
  const passwordHash = await hashPassword(password);

  if (user && user.passwordHash === passwordHash) {
    const token = {
      value: crypto.randomUUID(),
      userId: user.id,
      expiresAt: Date.now() + 60 * 60 * 1000
    };
    localStorage.setItem(TOKEN_KEY, JSON.stringify(token));
    return { token, user: { id: user.id, name: user.name, email: user.email } };
  }

  throw new AuthError("Invalid email or password");
}