import { Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { Loader } from './States';



export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  
  
  if (loading) {
    return <Loader text="Loading PropSpace..." />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
