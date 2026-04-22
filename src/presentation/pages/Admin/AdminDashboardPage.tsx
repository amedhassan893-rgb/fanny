import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { mockUsers, mockRequests, mockOffers } from '@/infrastructure/data/mockData';
import { Button, Card, Avatar, Badge, Input } from '@/presentation/components';
import { 
  Users, 
  Wrench, 
  FileText, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle,
  XCircle,
  Star,
  BarChart3,
  Shield
} from 'lucide-react';

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const { currentUser, requests, offers } = useAppStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'requests' | 'verification'>('overview');

  const totalUsers = mockUsers.length;
  const totalTechnicians = mockUsers.filter(u => u.role === 'technician').length;
  const totalRequests = mockRequests.length;
  const activeRequests = mockRequests.filter(r => r.status === 'pending').length;
  const completedRequests = mockRequests.filter(r => r.status === 'completed').length;

  const stats = [
    {
      label: 'Total Users',
      value: totalUsers,
      icon: Users,
      color: 'text-primary',
      change: '+12%',
    },
    {
      label: 'Active Requests',
      value: activeRequests,
      icon: FileText,
      color: 'text-warning',
      change: '+5%',
    },
    {
      label: 'Technicians',
      value: totalTechnicians,
      icon: Wrench,
      color: 'text-success',
      change: '+8%',
    },
    {
      label: 'Completion Rate',
      value: `${Math.round((completedRequests / totalRequests) * 100)}%`,
      icon: TrendingUp,
      color: 'text-purple-400',
      change: '+3%',
    },
  ];

  const pendingUsers = mockUsers.filter(u => u.role === 'technician' && !u.isVerified);

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-sm text-gray-400">Manage platform operations</p>
          </div>
          <Badge variant="primary">Admin</Badge>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
        >
          {stats.map((stat, index) => (
            <Card key={stat.label} variant="default" padding="md">
              <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
              <p className="text-xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </Card>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-3 mb-6"
        >
          {(['overview', 'users', 'requests', 'verification'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 rounded-xl font-medium transition-all capitalize ${
                activeTab === tab
                  ? 'bg-primary text-white'
                  : 'bg-surface text-gray-400 hover:text-white'
              }`}
            >
              {tab === 'verification' ? 'Verification' : tab}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <Card variant="default" padding="md">
                <h3 className="font-semibold text-white mb-4">Platform Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-surface-light rounded-xl">
                    <div className="flex items-center gap-3">
                      <BarChart3 size={20} className="text-primary" />
                      <span className="text-white">Total Requests</span>
                    </div>
                    <span className="font-semibold text-white">{totalRequests}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface-light rounded-xl">
                    <div className="flex items-center gap-3">
                      <Wrench size={20} className="text-success" />
                      <span className="text-white">Active Technicians</span>
                    </div>
                    <span className="font-semibold text-white">{totalTechnicians}</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface-light rounded-xl">
                    <div className="flex items-center gap-3">
                      <FileText size={20} className="text-warning" />
                      <span className="text-white">Pending Requests</span>
                    </div>
                    <span className="font-semibold text-white">{activeRequests}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card variant="default" padding="md">
                <h3 className="font-semibold text-white mb-4">All Users</h3>
                <div className="space-y-3">
                  {mockUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-3 bg-surface-light rounded-xl"
                    >
                      <div className="flex items-center gap-3">
                        <Avatar src={user.avatar} name={user.name} size="sm" />
                        <div>
                          <p className="text-white font-medium">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      </div>
                      <Badge variant={user.role === 'admin' ? 'error' : user.role === 'technician' ? 'primary' : 'default'}>
                        {user.role}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'requests' && (
            <motion.div
              key="requests"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card variant="default" padding="md">
                <h3 className="font-semibold text-white mb-4">Recent Requests</h3>
                <div className="space-y-3">
                  {mockRequests.map((request) => (
                    <div
                      key={request.id}
                      className="flex items-center justify-between p-3 bg-surface-light rounded-xl cursor-pointer hover:bg-surface transition-colors"
                      onClick={() => navigate(`/requests/${request.id}`)}
                    >
                      <div>
                        <p className="text-white font-medium">{request.title}</p>
                        <p className="text-xs text-gray-500">{request.category}</p>
                      </div>
                      <Badge
                        variant={
                          request.status === 'completed'
                            ? 'success'
                            : request.status === 'in_progress'
                            ? 'primary'
                            : 'warning'
                        }
                      >
                        {request.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'verification' && (
            <motion.div
              key="verification"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Card variant="default" padding="md">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <Shield size={20} className="text-primary" />
                  Verification Requests
                </h3>
                {pendingUsers.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No pending verifications</p>
                ) : (
                  <div className="space-y-3">
                    {pendingUsers.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-4 bg-surface-light rounded-xl"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar src={user.avatar} name={user.name} size="lg" />
                          <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-xs text-gray-500">{user.specialty}</p>
                            <p className="text-xs text-gray-500">{user.bio}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="danger">
                            <XCircle size={16} />
                          </Button>
                          <Button size="sm" variant="primary">
                            <CheckCircle size={16} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}