import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, UserRole } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string, role: UserRole) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS: User[] = [
  { id: 'admin1', name: 'Admin User', email: 'admin@agrovalue.com', role: 'admin', isApproved: true, location: 'Mumbai, India' },
  { id: 'f1', name: 'Ramesh Patil', email: 'farmer@agrovalue.com', role: 'farmer', isApproved: true, location: 'Ratnagiri, Maharashtra', phone: '+91 98765 43210' },
  { id: 'b1', name: 'Priya Sharma', email: 'buyer@agrovalue.com', role: 'buyer', isApproved: true, location: 'Mumbai, Maharashtra', phone: '+91 87654 32109' },
  { id: 'lo1', name: 'Vijay Desai', email: 'landowner@agrovalue.com', role: 'landowner', isApproved: true, location: 'Nashik, Maharashtra' },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, _password: string, role: UserRole): boolean => {
    const found = MOCK_USERS.find(u => u.email === email && u.role === role);
    if (found) {
      setUser(found);
      return true;
    }
    // Allow any login for demo
    const demoUser: User = {
      id: `demo-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role,
      isApproved: true,
      location: 'India',
    };
    setUser(demoUser);
    return true;
  };

  const logout = () => setUser(null);

  const register = (name: string, email: string, _password: string, role: UserRole) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
      isApproved: role === 'buyer',
      location: 'India',
    };
    setUser(newUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be inside AuthProvider');
  return ctx;
};
