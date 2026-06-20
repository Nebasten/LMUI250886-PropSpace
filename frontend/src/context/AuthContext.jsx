import { createContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';



export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); 

  
  useEffect(() => {
    const savedUser = localStorage.getItem('propspace_user');
    const savedToken = localStorage.getItem('propspace_token');

    if (savedUser && savedToken) {
      try {
        
        setUser(JSON.parse(savedUser));
      } catch {
        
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

  
  const saveUserSession = (data) => {
    const { token, ...userInfo } = data;
    if (token) {
      localStorage.setItem('propspace_token', token);
    }
    localStorage.setItem('propspace_user', JSON.stringify(userInfo));
    setUser(userInfo);
  };

  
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
