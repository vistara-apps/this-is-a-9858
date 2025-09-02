import React, { createContext, useState, useContext, useEffect } from 'react';
import farcasterService from '../services/farcasterService';
import supabaseService from '../services/supabaseService';

// Create context
const AuthContext = createContext();

/**
 * AuthProvider component
 * Provides authentication state and functions to the application
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is authenticated on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if user is authenticated with Farcaster
        const farcasterUser = await farcasterService.auth.getCurrentUser();
        
        if (farcasterUser) {
          // Get user from Supabase
          const supabaseUser = await supabaseService.user.getUserByFarcasterId(farcasterUser.farcaster_id);
          
          if (supabaseUser) {
            // User exists in Supabase
            setUser(supabaseUser);
          } else {
            // User doesn't exist in Supabase, create new user
            const newUser = await supabaseService.user.createUser({
              farcaster_id: farcasterUser.farcaster_id,
              username: farcasterUser.username,
              profile_picture_url: farcasterUser.profile_picture_url
            });
            
            setUser(newUser);
          }
        }
      } catch (err) {
        console.error('Error checking authentication:', err);
        setError('Failed to authenticate');
      } finally {
        setLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  /**
   * Sign in with Farcaster
   * @returns {Promise} - Promise that resolves when sign in is complete
   */
  const signInWithFarcaster = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Generate sign-in request
      const signInRequest = await farcasterService.auth.generateSignInRequest();
      
      // Wait for user to sign in
      const signInResult = await farcasterService.auth.waitForSignIn(signInRequest.request_id);
      
      if (signInResult.success) {
        // Get user from Farcaster
        const farcasterUser = signInResult.user;
        
        // Get user from Supabase
        const supabaseUser = await supabaseService.user.getUserByFarcasterId(farcasterUser.farcaster_id);
        
        if (supabaseUser) {
          // User exists in Supabase
          setUser(supabaseUser);
        } else {
          // User doesn't exist in Supabase, create new user
          const newUser = await supabaseService.user.createUser({
            farcaster_id: farcasterUser.farcaster_id,
            username: farcasterUser.username,
            profile_picture_url: farcasterUser.profile_picture_url
          });
          
          setUser(newUser);
        }
        
        return { success: true, user: supabaseUser || newUser };
      } else {
        throw new Error(signInResult.error || 'Failed to sign in with Farcaster');
      }
    } catch (err) {
      console.error('Error signing in with Farcaster:', err);
      setError(err.message || 'Failed to sign in');
      return { success: false, error: err.message || 'Failed to sign in' };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Sign out
   * @returns {Promise} - Promise that resolves when sign out is complete
   */
  const signOut = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Sign out from Farcaster
      await farcasterService.auth.signOut();
      
      // Clear user state
      setUser(null);
      
      return { success: true };
    } catch (err) {
      console.error('Error signing out:', err);
      setError(err.message || 'Failed to sign out');
      return { success: false, error: err.message || 'Failed to sign out' };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update user profile
   * @param {Object} profileData - Profile data to update
   * @returns {Promise} - Promise that resolves when profile is updated
   */
  const updateProfile = async (profileData) => {
    if (!user) {
      return { success: false, error: 'Not authenticated' };
    }
    
    try {
      // Update user in Supabase
      const updatedUser = await supabaseService.user.updateUser(user.user_id, profileData);
      
      // Update user state
      setUser(updatedUser);
      
      return { success: true, user: updatedUser };
    } catch (err) {
      console.error('Error updating profile:', err);
      return { success: false, error: err.message || 'Failed to update profile' };
    }
  };

  // Context value
  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    signInWithFarcaster,
    signOut,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * useAuth hook
 * @returns {Object} - Authentication state and functions
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

