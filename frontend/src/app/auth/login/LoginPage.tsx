import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAppStore } from '@/store/appStore';
import { authApi } from '@/lib/api/client';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { setUser, setToken, setLoadingAuth } = useAppStore();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    
    try {
      const response = await authApi.login(email, password);
      const { user, token } = response.data;
      
      setUser(user);
      setToken(token);
      localStorage.setItem('auth_token', token);
      
      navigate('/dashboard');
    } catch (err) {
      setError('Неверный email или пароль');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="you@example.com"
        disabled={loading}
      />
      
      <Input
        label="Пароль"
        type="password"
        value={password}
        onChange={setPassword}
        placeholder="••••••••"
        disabled={loading}
      />
      
      {error && (
        <div className="bg-red-50 text-error text-sm p-3 rounded-lg" role="alert">
          {error}
        </div>
      )}
      
      <Button 
        type="submit" 
        variant="primary" 
        size="lg" 
        loading={loading}
        className="w-full"
      >
        Войти
      </Button>
      
      {/* Demo login for development */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-xs text-text-secondary text-center mb-3">
          Демо-доступ (разработка)
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Button 
            type="button" 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setEmail('student@demo.com');
              setPassword('demo123');
            }}
          >
            Ученик
          </Button>
          <Button 
            type="button" 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setEmail('teacher@demo.com');
              setPassword('demo123');
            }}
          >
            Учитель
          </Button>
        </div>
      </div>
    </form>
  );
};

export default LoginPage;
