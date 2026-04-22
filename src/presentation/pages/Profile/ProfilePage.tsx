import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { Button, Card, Avatar, Badge } from '@/presentation/components';
import { User, Mail, Phone, MapPin, Star, Shield, Edit, Settings, LogOut, CheckCircle } from 'lucide-react';

export function ProfilePage() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAppStore();
  const [activeTab, setActiveTab] = useState<'info' | 'settings'>('info');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: User, label: 'Profile Info', tab: 'info' },
    { icon: Settings, label: 'Settings', tab: 'settings' },
  ];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <Card variant="elevated" padding="lg" className="mb-6">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <Avatar
                src={currentUser?.avatar}
                name={currentUser?.name}
                size="xl"
              />
              <button className="absolute bottom-0 right-0 p-2 bg-primary rounded-full">
                <Edit size={14} className="text-white" />
              </button>
            </div>
            <h1 className="text-xl font-bold text-white">{currentUser?.name}</h1>
            <p className="text-gray-400">{currentUser?.email}</p>
            <Badge variant="primary" className="mt-2">
              {currentUser?.role}
            </Badge>
          </div>
        </Card>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-3 mb-6"
        >
          {menuItems.map((item) => (
            <button
              key={item.tab}
              onClick={() => setActiveTab(item.tab as 'info' | 'settings')}
              className={`flex-1 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 ${
                activeTab === item.tab
                  ? 'bg-primary text-white'
                  : 'bg-surface text-gray-400 hover:text-white'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </motion.div>

        {activeTab === 'info' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Card variant="default" padding="md" className="mb-4">
              <h3 className="font-semibold text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-white">{currentUser?.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Phone</p>
                    <p className="text-white">{currentUser?.phone || 'Not set'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Address</p>
                    <p className="text-white">{currentUser?.address || 'Not set'}</p>
                  </div>
                </div>
              </div>
            </Card>

            {currentUser?.role === 'technician' && (
              <Card variant="default" padding="md" className="mb-4">
                <h3 className="font-semibold text-white mb-4">Professional Info</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Shield size={18} className="text-gray-500" />
                      <div>
                        <p className="text-xs text-gray-500">Specialty</p>
                        <p className="text-white">{currentUser?.specialty || 'General'}</p>
                      </div>
                    </div>
                    {currentUser?.isVerified && (
                      <Badge variant="success">
                        <CheckCircle size={12} className="mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <Star size={18} className="text-gray-500" />
                    <div>
                      <p className="text-xs text-gray-500">Rating</p>
                      <div className="flex items-center gap-2">
                        <span className="text-white">{currentUser?.rating?.toFixed(1) || '0.0'}</span>
                        <span className="text-gray-500">({currentUser?.reviewsCount || 0} reviews)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </motion.div>
        )}

        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Card variant="default" padding="md">
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-light transition-colors">
                  <span className="text-white">Notifications</span>
                  <Switch />
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-light transition-colors">
                  <span className="text-white">Language</span>
                  <span className="text-gray-500">English</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-surface-light transition-colors">
                  <span className="text-white">Privacy</span>
                </button>
              </div>
            </Card>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-6"
        >
          <Button variant="danger" fullWidth onClick={handleLogout}>
            <LogOut size={18} className="mr-2" />
            Logout
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}

function Switch() {
  const [checked, setChecked] = useState(false);
  return (
    <button
      onClick={() => setChecked(!checked)}
      className={`w-11 h-6 rounded-full transition-colors ${
        checked ? 'bg-primary' : 'bg-surface-light'
      }`}
    >
      <div
        className={`w-5 h-5 bg-white rounded-full transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0.5'
        } ${checked ? 'translate-x-5' : ''}`}
      />
    </button>
  );
}