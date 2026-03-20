import { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "../api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check session when app loads
  useEffect(() => {
    const checkSession = async () => {
      try {
        const data = await apiFetch("/auth/me");
        if (data.success) {
          setUser(data);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (credentials) => {
    const response = await apiFetch("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (response.success) {
        setUser(response);
    }
    return response;
  };

  const logout = async () => {
    setUser(null); // Immediate state update
    localStorage.removeItem("token"); // Clean up old tokens
    try {
      await apiFetch("/auth/logout", { method: "POST" });
    } catch (e) {
      console.error("Server logout failed", e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}