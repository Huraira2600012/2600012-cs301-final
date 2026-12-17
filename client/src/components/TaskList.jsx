import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { defaultTaskService } from "../services/taskService.js";
import { useAsync } from "../hooks/useAsync.js";
import { setTasks, toggleDone, removeTask } from "../store/tasksSlice.js";
import { Card } from "./Card.jsx";
import { TaskItem } from "./TaskItem.jsx";

export function TaskList() {
  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.tasks.items);
  const [search, setSearch] = useState("");
  const [actionError, setActionError] = useState("");
  const searchInputRef = useRef(null);

  const loadTasks = useCallback(async () => {
    const existing = defaultTaskService.getAll();
    if (existing.length === 0) {
      return defaultTaskService.loadSeed("/tasks.json");
    }
    return existing;
  }, []);

  const { data, loading, error } = useAsync(loadTasks);

  useEffect(() => {
    if (data) {
      dispatch(setTasks(data));
    }
  }, [data, dispatch]);

  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((t) => t.title.toLowerCase().includes(q));
  }, [tasks, search]);

  const doneCount = useMemo(() => tasks.filter((t) => t.done).length, [tasks]);

  const handleToggle = (task) => {
    setActionError("");
    try {
      defaultTaskService.update(task.id, { done: !task.done });
      dispatch(toggleDone(task.id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  const handleRemove = (id) => {
    setActionError("");
    try {
      defaultTaskService.remove(id);
      dispatch(removeTask(id));
    } catch (err) {
      setActionError(err.message);
    }
  };

  return (
    <Card>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <h2 style={{ margin: 0 }}>Tasks</h2>
        <span style={{ color: "#6b7280", fontSize: "0.9rem" }}>
          Done: {doneCount} / {tasks.length}
        </span>
      </div>

      <input
        ref={searchInputRef}
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search tasks..."
        style={{
          width: "100%",
          padding: "0.6rem 0.75rem",
          border: "1px solid #d1d5db",
          borderRadius: "6px",
          marginBottom: "1rem",
          boxSizing: "border-box"
        }}
      />

      {loading && <p>Loading tasks...</p>}
      {error && <p style={{ color: "#dc2626" }}>Error: {error}</p>}
      {actionError && <p style={{ color: "#dc2626" }}>{actionError}</p>}

      {!loading && !error && (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {filteredTasks.length === 0 ? (
            <li style={{ color: "#6b7280", padding: "0.5rem 0" }}>No tasks found.</li>
          ) : (
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                title={task.title}
                priority={task.priority}
                done={task.done}
                onToggle={() => handleToggle(task)}
                onRemove={() => handleRemove(task.id)}
              />
            ))
          )}
        </ul>
      )}
    </Card>
  );
}