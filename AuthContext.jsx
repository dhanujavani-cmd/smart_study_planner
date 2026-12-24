import { createContext, useContext, useEffect, useState } from 'react';
import { setAuthToken } from '../services/api';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('study_user')) || null; }
    catch { return null; }
  });
  const [token, setToken] = useState(() => localStorage.getItem('study_token') || '');

  useEffect(() => { setAuthToken(token); }, [token]);

  function login(data) {
    localStorage.setItem('study_token', data.token);
    localStorage.setItem('study_user', JSON.stringify(data.user));
    setToken(data.token); setUser(data.user); setAuthToken(data.token);
  }
  function logout() {
    localStorage.removeItem('study_token'); localStorage.removeItem('study_user');
    setToken(''); setUser(null); setAuthToken('');
  }
  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
