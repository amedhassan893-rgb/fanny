import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { mockUsers } from '@/infrastructure/data/mockData';
import { Button, Input, Card } from '@/presentation/components';
import { Mail, Lock, User, Phone } from 'lucide-react';

export function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAppStore();
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    role: 'customer' as 'customer' | 'technician',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    if (isRegister && (!formData.name || !formData.phone)) {
      setError('Please fill in all fields');
      return;
    }

    if (!isRegister) {
      const user = mockUsers.find(u => u.email === formData.email);
      if (user) {
        login(user);
        navigate(user.role === 'admin' ? '/admin' : '/home');
      } else {
        const demoUser = mockUsers[0];
        login(demoUser);
        navigate('/home');
      }
    } else {
      const newUser = {
        id: String(mockUsers.length + 1),
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        role: formData.role,
        createdAt: new Date(),
      };
      login(newUser);
      navigate('/home');
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">FixNow</h1>
          <p className="text-gray-400">
            {isRegister ? 'Create your account' : 'Welcome back'}
          </p>
        </div>

        <Card variant="elevated" padding="lg">
          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
              >
                <Input
                  label="Full Name"
                  placeholder="Enter your name"
                  icon={<User size={18} />}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </motion.div>
            )}

            <Input
              label="Email"
              type="email"
              placeholder="Enter your email"
              icon={<Mail size={18} />}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />

            <Input
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={<Lock size={18} />}
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />

            {isRegister && (
              <>
                <Input
                  label="Phone"
                  type="tel"
                  placeholder="Enter your phone"
                  icon={<Phone size={18} />}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">I am a:</label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'customer' })}
                      className={`flex-1 py-3 rounded-xl border transition-all ${
                        formData.role === 'customer'
                          ? 'border-primary bg-primary/10 text-white'
                          : 'border-border text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'technician' })}
                      className={`flex-1 py-3 rounded-xl border transition-all ${
                        formData.role === 'technician'
                          ? 'border-primary bg-primary/10 text-white'
                          : 'border-border text-gray-400 hover:border-gray-500'
                      }`}
                    >
                      Technician
                    </button>
                  </div>
                </div>
              </>
            )}

            {error && (
              <p className="text-sm text-error text-center">{error}</p>
            )}

            <Button type="submit" fullWidth size="lg">
              {isRegister ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-400">
              {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={() => {
                  setIsRegister(!isRegister);
                  setError('');
                }}
                className="text-primary hover:underline"
              >
                {isRegister ? 'Sign in' : 'Register'}
              </button>
            </p>
          </div>
        </Card>

        <p className="text-center text-gray-500 text-sm mt-6">
          Demo: Use any email to login
        </p>
      </motion.div>
    </div>
  );
}