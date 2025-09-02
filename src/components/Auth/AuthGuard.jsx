import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import FarcasterLogin from './FarcasterLogin';

/**
 * AuthGuard component
 * Protects routes that require authentication
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render when authenticated
 */
const AuthGuard = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-700">
        <div className="glass p-6 rounded-lg flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-700">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">GigsLocal</h1>
            <p className="text-white/70">Your neighborhood marketplace for tasks and skills</p>
          </div>
          
          <FarcasterLogin />
        </div>
      </div>
    );
  }

  // Render children if authenticated
  return children;
};

export default AuthGuard;

