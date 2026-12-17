import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export function Navbar() {
  const { token, user, logout } = useAuth();
  const navigate = useNavigate();

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#60a5fa" : "#f9fafb",
    textDecoration: "none",
    fontWeight: isActive ? 700 : 400
  });

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0.9rem 1.5rem",
        backgroundColor: "#111827",
        color: "#f9fafb"
      }}
    >
      <NavLink to="/" style={{ color: "#f9fafb", textDecoration: "none", fontWeight: 700, fontSize: "1.1rem" }}>
        TaskBoard
      </NavLink>
      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
        <NavLink to="/" style={linkStyle}>
          Tasks
        </NavLink>
        <NavLink to="/add" style={linkStyle}>
          Add Task
        </NavLink>
        {token ? (
          <>
            <span style={{ fontSize: "0.85rem", color: "#9ca3af" }}>{user?.name || "Logged in"}</span>
            <button
              type="button"
              onClick={handleLogout}
              style={{
                background: "#374151",
                color: "#f9fafb",
                border: "none",
                borderRadius: "6px",
                padding: "0.35rem 0.75rem",
                cursor: "pointer"
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login" style={linkStyle}>
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}