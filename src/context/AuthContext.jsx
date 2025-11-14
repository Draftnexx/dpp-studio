import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';

/**
 * AuthContext - Globaler Authentication State & Provider
 */

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Check if user is logged in on mount
  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user || null);
      } catch (err) {
        console.error('Error checking user session:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    checkUser();

    // ✅ Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user || null);
        setError(null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // ✅ Signup mit Email und Password
  const signup = async (email, password, fullName) => {
    try {
      setError(null);
      const { data, error: signupError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (signupError) {
        // Friendly message for common rate-limit/email delivery issues
        const msg = signupError.message || '';
        if (/rate/i.test(msg) || /email.*limit/i.test(msg) || /too many requests/i.test(msg)) {
          setError('E-Mail-Rate-Limit erreicht. Für Tests: deaktiviere E-Mail-Bestätigung in Supabase Authentication Settings oder konfiguriere SMTP (Mailgun/SendGrid). Versuche es später.');
        } else {
          setError(msg);
        }
        return null;
      }

      // If a session is returned, explicitly set it so the client includes the JWT in requests
      if (data?.session) {
        try {
          await supabase.auth.setSession({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
          });
        } catch (e) {
          console.warn('Fehler beim Setzen der Session nach Signup:', e);
        }
      }

      setUser(data.user || data?.session?.user || null);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // ✅ Login mit Email und Password
  const login = async (email, password) => {
    try {
      setError(null);
      const { data, error: loginError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (loginError) {
        setError(loginError.message);
        return null;
      }

      // Ensure the session is set so PostgREST receives the access token
      if (data?.session) {
        try {
          await supabase.auth.setSession({
            access_token: data.session.access_token,
            refresh_token: data.session.refresh_token,
          });
        } catch (e) {
          console.warn('Fehler beim Setzen der Session nach Login:', e);
        }
      }

      setUser(data.user || data?.session?.user || null);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // ✅ Logout
  const logout = async () => {
    try {
      setError(null);
      const { error: logoutError } = await supabase.auth.signOut();

      if (logoutError) {
        setError(logoutError.message);
        return false;
      }

      setUser(null);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  // ✅ Password Reset
  const resetPassword = async (email) => {
    try {
      setError(null);
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (resetError) {
        setError(resetError.message);
        return false;
      }

      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  const value = {
    user,
    loading,
    error,
    signup,
    login,
    logout,
    resetPassword,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
