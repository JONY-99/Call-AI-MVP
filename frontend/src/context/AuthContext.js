// frontend/src/context/AuthContext.jsx
import React, { createContext, useEffect, useState } from "react";
import { login as apiLogin, getMe as apiGetMe } from "../services/authService";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // avtomatik tokendan userni yuklash
  useEffect(() => {
    async function init() {
      const token = localStorage.getItem("token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const me = await apiGetMe();
        setUser(me);
      } catch (e) {
        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    init();
  }, []);

  const signIn = async (email, password) => {
    const data = await apiLogin(email, password);
    if (data?.token) {
      localStorage.setItem("token", data.token);
      const me = await apiGetMe();
      setUser(me);
      return me;
    }
    throw new Error("Login muvaffaqiyatsiz");
  };

  const signOut = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
