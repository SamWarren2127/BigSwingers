/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  // Rehydrate from sessionStorage so login survives a page refresh
  const [user, setUser] = useState(() => {
    const saved = sessionStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Real login — calls FakeStoreAPI and gets back a JWT token
  // Returns { ok: true } on success, { ok: false, message } on failure
  async function login(username, password) {
    try {
      const res = await fetch('https://fakestoreapi.com/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        return { ok: false, message: 'Invalid username or password.' };
      }

      const { token } = await res.json();

      // Store the token + username so we can show the name in the navbar
      const userData = { username, token };
      setUser(userData);
      sessionStorage.setItem('user', JSON.stringify(userData));
      return { ok: true };
    } catch {
      return { ok: false, message: 'Network error — could not reach the server.' };
    }
  }

  function logout() {
    setUser(null);
    sessionStorage.removeItem('user');
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
