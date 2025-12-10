import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const ProtectedRoute = ({ requiredRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // You can render a loading spinner here if you want
    return null;
  }

  if (!user) {
    // User not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  // If a specific role is required and user doesn't have it
  if (requiredRole && user.role !== requiredRole) {
    // Redirect to their respective dashboard if they're logged in but with wrong role
    return <Navigate to={`/${user.role}`} replace />;
  }

  // User is authenticated and has the required role
  return <Outlet />;
};

export default ProtectedRoute;
