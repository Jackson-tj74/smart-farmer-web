import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🌱 Smart Farmer</h1>
      <div className="flex items-center gap-4">
        <span className="text-sm">Welcome, {user?.name}</span>
        <button onClick={logout} className="bg-green-600 hover:bg-green-500 p-2 rounded-full">
          <LogOut size={20} />
        </button>
      </div>
    </nav>
  );
};