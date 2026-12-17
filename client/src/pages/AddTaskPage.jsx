import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { defaultTaskService } from "../services/taskService.js";
import { addTask } from "../store/tasksSlice.js";
import { Card } from "../components/Card.jsx";

export function AddTaskPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [titleError, setTitleError] = useState("");
  const [serviceError, setServiceError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setTitleError("");
    setServiceError("");

    if (title.trim().length < 3) {
      setTitleError("Title must be at least 3 characters.");
      return;
    }

    try {
      const created = defaultTaskService.add({ title: title.trim(), priority });
      dispatch(addTask(created));
      navigate("/");
    } catch (err) {
      setServiceError(err.message);
    }
  };

  return (
    <Card style={{ maxWidth: "500px", margin: "2rem auto" }}>
      <h2 style={{ marginTop: 0 }}>Add Task</h2>
      <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Finish React lab"
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
          />
          {titleError && <small style={{ color: "#dc2626" }}>{titleError}</small>}
        </div>

        <div>
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {serviceError && <p style={{ color: "#dc2626", margin: 0 }}>{serviceError}</p>}

        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            padding: "0.6rem",
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          Save Task
        </button>
      </form>
    </Card>
  );
}