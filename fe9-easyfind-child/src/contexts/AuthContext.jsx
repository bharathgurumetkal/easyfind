import React, { createContext, useContext, useState } from "react";

// ─── Demo Users ───────────────────────────────────────────────────────────────
const DEMO_USERS = {
  student: {
    name: "Demo Student",
    email: "student.demo@vnrvjiet.in",
    picture: "https://ui-avatars.com/api/?name=Demo+Student&background=4f46e5&color=fff&size=128",
    role: "student",
    rollNo: "22071A0001",
  },
  security: {
    name: "Demo Security",
    email: "security.demo@vnrvjiet.in",
    picture: "https://ui-avatars.com/api/?name=Security+Demo&background=059669&color=fff&size=128",
    role: "security",
    rollNo: "SECURITY",
  },
};

const STORAGE_KEY = "easyfind_demo_user";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Rehydrate from localStorage so refresh keeps state
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;
  const loading = false; // No async auth checks in demo mode

  const loginAsDemo = (role) => {
    const demoUser = DEMO_USERS[role] || DEMO_USERS.student;
    setUser(demoUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(demoUser));
    console.log(`✅ Demo login as ${role}:`, demoUser);
  };

  // "Logout" in demo mode: switch role by clearing state, go to role-selector
  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  // Stubs kept so old components that import these don't break
  const loginWithGoogle = () => {};
  const checkLoginStatus = () => {};
  const token = null;

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated, loginWithGoogle, loginAsDemo, logout, loading, checkLoginStatus, token }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
