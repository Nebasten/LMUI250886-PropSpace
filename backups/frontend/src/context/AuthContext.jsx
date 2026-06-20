import { createContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

// this context holds the logged in user info and exposes login/logout/register
// functions so any component in the app can access them
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while we check localStorage on first load

  // on app start, check if we already have a saved user/token from a previous session
  useEffect(() => {
    const savedUser = localStorage.getItem('propspace_user');
    const savedToken = localStorage.getItem('propspace_token');

    if (savedUser && savedToken) {
      try {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(JSON.parse(savedUser));
      } catch {
        // if the saved data is corrupted for some reason, just clear it
        localStorage.removeItem('propspace_user');
        localStorage.removeItem('propspace_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await authService.loginUser({ email, password });
    saveUserSession(data);
    return data;
  };

  const register = async (username, email, password) => {
    const data = await authService.registerUser({ username, email, password });
    saveUserSession(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('propspace_token');
    localStorage.removeItem('propspace_user');
    setUser(null);
  };

  // helper used after login/register/profile update to keep localStorage + state in sync
  const saveUserSession = (data) => {
    const { token, ...userInfo } = data;
    if (token) {
      localStorage.setItem('propspace_token', token);
    }
    localStorage.setItem('propspace_user', JSON.stringify(userInfo));
    setUser(userInfo);
  };

  // called after a profile update so the new info shows up everywhere immediately
  const updateUserInState = (updatedFields) => {
    const newUser = { ...user, ...updatedFields };
    localStorage.setItem('propspace_user', JSON.stringify(newUser));
    setUser(newUser);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUserInState }}
    >
      {children}
    </AuthContext.Provider>
  );
}
