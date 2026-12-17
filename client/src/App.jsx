import { Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { LoginPage } from "./pages/LoginPage.jsx";
import { AddTaskPage } from "./pages/AddTaskPage.jsx";
import { useAuth } from "./context/AuthContext.jsx";

function ProtectedRoute({ children }) {
  const { token } = useAuth();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", fontFamily: "system-ui, sans-serif" }}>
      <Navbar />
      <main style={{ maxWidth: "760px", margin: "0 auto", padding: "1.5rem" }}>
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/add"
            element={
              <ProtectedRoute>
                <AddTaskPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}