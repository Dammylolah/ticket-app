import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load session if user already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("ticketapp_user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  // Login simulation
  const login = (email, password) => {
    if (!email || !password) return { success: false, message: "Missing fields" };

    const newUser = { email, token: "fake-token-" + Date.now() };
    localStorage.setItem("ticketapp_user", JSON.stringify(newUser));
    setUser(newUser);
    return { success: true };
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("ticketapp_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};