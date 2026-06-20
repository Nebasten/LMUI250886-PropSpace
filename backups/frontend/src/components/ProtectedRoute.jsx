import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { Loader } from './States';

// wraps pages that should only be visible to logged in users
// if there's no user, kick them back to the login screen
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // while we're still checking localStorage for a saved session, show a loader
  // instead of flashing the login page for a split second
  if (loading) {
    return <Loader text="Loading PropSpace..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
