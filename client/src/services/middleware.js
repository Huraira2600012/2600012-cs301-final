export function withLogging(fn, name) {
  return function (...args) {
    console.log(`[CALL] ${name}`, args);
    try {
      const result = fn(...args);
      console.log(`[RESULT] ${name}`, result);
      return result;
    } catch (error) {
      console.error(`[ERROR] ${name}`, error.message);
      throw error;
    }
  };
}

export function parseId(value) {
  const num = Number(value);
  if (!Number.isInteger(num) || num <= 0 || String(value).trim() === "") {
    throw new Error(`Invalid ID: ${value}`);
  }
  return num;
}

export function requireAuth(fn, getTokenFn) {
  return function (...args) {
    const token = getTokenFn();
    if (!token || !token.value || Date.now() > token.expiresAt) {
      const err = new Error("Unauthorized");
      err.name = "AuthError";
      throw err;
    }
    return fn(...args);
  };
}