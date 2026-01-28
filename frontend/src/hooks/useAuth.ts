// src/hooks/useAuth.ts
import { useEffect, useState } from 'react';
import { api, parseResponse } from '@/lib/api';
import { getToken, setToken, clearToken, isAuthenticated } from '@/lib/auth';

interface User {
  _id: string;
  email: string;
  name: string;
  companyName: string;
  isVerified: boolean;
  role: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      const token = getToken();
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.getProfile(token);
        const data = await parseResponse(response);
        setUser(data);
      } catch (err) {
        clearToken();
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.login({ email, password });
      const data = await parseResponse(response);
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string, companyName?: string, role?: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.register({ email, password, name, companyName, role });
      const data = await parseResponse(response);
      setToken(data.token);
      setUser(data.user);
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    clearToken();
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };
};
