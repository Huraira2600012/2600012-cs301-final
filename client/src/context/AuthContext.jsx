import { createContext, useContext, useState } from "react";
import {
  login as loginService,
  register as registerService,
  logout as logoutService,
  getToken,
  getCurrentUser
} from "../services/auth.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    const t = getToken();
    return t && Date.now() <= t.expiresAt ? t : null;
  });
  const [user, setUser] = useState(() => getCurrentUser());

  const login = async (email, password) => {
    const result = await loginService(email, password);
    setToken(result.token);
    setUser(result.user);
    return result;
  };

  const register = async (name, email, password) => {
    return registerService(name, email, password);
  };

  const logout = () => {
    logoutService();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}