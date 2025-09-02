import React, { useState } from 'react';
import Button from '../Button';
import { useAuth } from '../../hooks/useAuth';

/**
 * FarcasterLogin component
 * Handles Farcaster authentication
 */
const FarcasterLogin = () => {
  const { signInWithFarcaster, loading, error } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  /**
   * Handle login with Farcaster
   */
  const handleLogin = async () => {
    setIsLoading(true);
    setErrorMessage('');
    
    try {
      const result = await signInWithFarcaster();
      
      if (!result.success) {
        setErrorMessage(result.error || 'Failed to sign in with Farcaster');
      }
    } catch (err) {
      console.error('Error signing in with Farcaster:', err);
      setErrorMessage('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 rounded-lg glass">
      <h2 className="text-xl font-semibold text-white mb-4">Sign in with Farcaster</h2>
      
      <p className="text-white/70 text-sm mb-6 text-center">
        Connect with your Farcaster account to access GigsLocal and start finding or offering gigs in your neighborhood.
      </p>
      
      <Button
        onClick={handleLogin}
        disabled={isLoading || loading}
        className="w-full"
      >
        {isLoading || loading ? 'Connecting...' : 'Connect with Farcaster'}
      </Button>
      
      {(errorMessage || error) && (
        <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-md text-white text-sm">
          {errorMessage || error}
        </div>
      )}
      
      <div className="mt-6 text-white/50 text-xs text-center">
        By connecting, you agree to our Terms of Service and Privacy Policy.
      </div>
    </div>
  );
};

export default FarcasterLogin;

