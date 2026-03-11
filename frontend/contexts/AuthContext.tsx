"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import { setCookie, deleteCookie, getCookie } from 'cookies-next';
import { api } from '../lib/api';

type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
  token?: string;
  profilePhoto?: string;
};

interface AuthContextType {
  user: User | null;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simple mock restoration from cookie for now. Custom hydrate logic goes here.
    const token = getCookie('token');
    const userData = getCookie('user');
    
    if (token && userData) {
      try {
        setUser(JSON.parse(userData as string));
      } catch (e) {}
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: any) => {
    try {
      const res = await api.post('/auth/login', credentials);
      const { token, ...userData } = res.data;
      
      setCookie('token', token);
      setCookie('user', JSON.stringify(userData));
      setUser(userData);
      
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const registerUser = async (data: any) => {
    try {
      const res = await api.post('/auth/register', data);
      const { token, ...userData } = res.data;
      
      setCookie('token', token);
      setCookie('user', JSON.stringify(userData));
      setUser(userData);
      
      return res.data;
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    deleteCookie('token');
    deleteCookie('user');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider value={{ user, login, register: registerUser, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
