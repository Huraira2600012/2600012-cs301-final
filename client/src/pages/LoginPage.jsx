import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { Card } from "../components/Card.jsx";

export function LoginPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    try {
      if (isRegister) {
        await register(name, email, password);
        setInfo("Account created! You can now log in.");
        setIsRegister(false);
      } else {
        await login(email, password);
        navigate("/");
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Card style={{ maxWidth: "420px", margin: "2rem auto" }}>
      <h2 style={{ marginTop: 0 }}>{isRegister ? "Register" : "Login"}</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.9rem" }}>
        {isRegister && (
          <div>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
            />
          </div>
        )}
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: "100%", padding: "0.5rem", marginTop: "0.25rem", boxSizing: "border-box" }}
          />
        </div>

        {error && <p style={{ color: "#dc2626", margin: 0 }}>{error}</p>}
        {info && <p style={{ color: "#059669", margin: 0 }}>{info}</p>}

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
          {isRegister ? "Create Account" : "Sign In"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setIsRegister(!isRegister);
          setError("");
          setInfo("");
        }}
        style={{
          marginTop: "0.9rem",
          background: "transparent",
          border: "none",
          color: "#2563eb",
          cursor: "pointer",
          padding: 0
        }}
      >
        {isRegister ? "Already have an account? Login" : "Need an account? Register"}
      </button>
    </Card>
  );
}