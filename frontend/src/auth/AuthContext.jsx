import React, { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loginOptions, setLoginOptions] = useState([]);

  useEffect(() => {
    let active = true;

    async function bootstrapAuth() {
      try {
        const [options, me] = await Promise.all([
          api.get('/auth/login-options'),
          api.get('/auth/me').catch(() => ({ authenticated: false })),
        ]);

        if (!active) {
          return;
        }

        setLoginOptions(options.providers ?? []);
        setUser(me.authenticated ? me : null);
      } catch (error) {
        if (active) {
          setUser(null);
          setLoginOptions([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    bootstrapAuth();

    return () => {
      active = false;
    };
  }, []);

  const logout = async () => {
    await fetch('http://localhost:8080/api/auth/logout', {
      method: 'POST',
      credentials: 'include',
    });
    setUser(null);
  };

  const value = {
    user,
    loading,
    loginOptions,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
