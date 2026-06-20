import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

// small wrapper hook so components can just do useAuth() instead of
// importing useContext + AuthContext every time
export default function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
