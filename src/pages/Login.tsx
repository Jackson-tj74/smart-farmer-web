
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Sprout } from 'lucide-react';
import { useNavigate } from 'react-router';

export const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'farmer' });
  const { login, register } = useAuth();
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await register(formData);
      } else {
        await login(formData.email, formData.password);
        navigate('/chat')
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-green-100 rounded-full text-green-700">
            <Sprout size={40} />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {isRegister ? 'Kwiyandikisha' : 'Kwinjira'}
        </h2>

        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-sm font-medium text-gray-700">Izina</label>
              <input
                type="text"
                required
                className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              required
              className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Ijambo ry'ibanga</label>
            <input
              type="password"
              required
              className="mt-1 w-full p-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>
          
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">
            {isRegister ? 'Iyandikishe' : 'Winjire'}
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-600">
          {isRegister ? 'Urafite konti?' : 'Nta konti ufite?'}{' '}
          <button onClick={() => setIsRegister(!isRegister)} className="text-green-600 font-bold hover:underline">
            {isRegister ? 'Winjira hano' : 'Iyandikishe hano'}
          </button>
        </div>
      </div>
    </div>
  );
};