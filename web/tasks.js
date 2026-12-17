export const tasks = [
  { title: "Review HTML5 tags", priority: "low", done: true },
  { title: "Build Bootstrap grid", priority: "medium", done: true },
  { title: "Finish Lab 03 exercises", priority: "high", done: false },
  { title: "Study ES6 modules", priority: "high", done: false },
  { title: "Practice DOM validation", priority: "medium", done: false },
  { title: "Clean up CSS styles", priority: "low", done: false }
];

export class Task {
  constructor(title, priority = "low", done = false) {
    this.title = title;
    this.priority = priority;
    this.done = done;
  }

  toString() {
    const status = this.done ? "Done" : "Pending";
    return `[${this.priority.toUpperCase()}] ${this.title} (${status})`;
  }
}

export function countByPriority(list) {
  const counts = { low: 0, medium: 0, high: 0 };
  for (let i = 0; i < list.length; i++) {
    const { priority } = list[i];
    if (priority in counts) {
      counts[priority]++;
    }
  }
  return counts;
}

export const pendingTitles = (list) =>
  list.filter((t) => !t.done).map(({ title }) => title);

export const addTask = (list, newTask) => [...list, newTask];

export const sum = (...nums) => nums.reduce((acc, n) => acc + n, 0);

export function loadWithCallback(cb) {
  setTimeout(() => {
    cb(null, tasks);
  }, 500);
}

export function loadWithPromise() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(tasks);
    }, 500);
  });
}

export async function loadWithAsync() {
  try {
    const data = await loadWithPromise();
    return data;
  } catch (err) {
    console.error(err);
    return [];
  }
}
// console.log(a) before `var a` prints `undefined` because `var` declarations are hoisted and initialized with `undefined` at the top of their scope.
// console.log(b) before `let b` throws a `ReferenceError` because `let` is hoisted but stays in the Temporal Dead Zone (TDZ) until its declaration line is executed.