import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { mockRequests, mockOffers, serviceCategories } from '@/infrastructure/data/mockData';
import { Button, Card, RequestCard, Badge } from '@/presentation/components';
import { ServiceCategory } from '@domain/entities/ServiceRequest';
import { Briefcase, Clock, CheckCircle, TrendingUp, DollarSign, Star, Filter } from 'lucide-react';

export function TechnicianDashboardPage() {
  const navigate = useNavigate();
  const { currentUser, offers, requests } = useAppStore();
  const [activeTab, setActiveTab] = useState<'active' | 'available'>('available');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | ''>('');

  const technicianOffers = offers.filter(o => o.technicianId === currentUser?.id);
  const myAcceptedOffers = technicianOffers.filter(o => o.status === 'accepted');
  
  const availableRequests = mockRequests.filter(r => 
    r.status === 'pending' && 
    (!selectedCategory || r.category === selectedCategory)
  );

  const stats = [
    {
      label: 'Active Jobs',
      value: myAcceptedOffers.length,
      icon: Briefcase,
      color: 'text-primary',
    },
    {
      label: 'Pending',
      value: technicianOffers.filter(o => o.status === 'pending').length,
      icon: Clock,
      color: 'text-warning',
    },
    {
      label: 'Completed',
      value: myAcceptedOffers.filter(o => o.status === 'accepted').length,
      icon: CheckCircle,
      color: 'text-success',
    },
    {
      label: 'Rating',
      value: currentUser?.rating?.toFixed(1) || '0.0',
      icon: Star,
      color: 'text-warning',
    },
  ];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center overflow-hidden">
            {currentUser?.avatar ? (
              <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl font-bold text-gray-400">
                {currentUser?.name?.charAt(0)}
              </span>
            )}
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{currentUser?.name}</h1>
            <p className="text-sm text-gray-400">{currentUser?.specialty || 'Technician'}</p>
            <div className="flex items-center gap-2 mt-1">
              <Star size={14} className="text-warning fill-current" />
              <span className="text-sm text-warning">{currentUser?.rating?.toFixed(1) || '0.0'}</span>
              <span className="text-xs text-gray-500">
                ({currentUser?.reviewsCount || 0} reviews)
              </span>
            </div>
          </div>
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
          <button
            onClick={() => setActiveTab('available')}
            className={`flex-1 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'available'
                ? 'bg-primary text-white'
                : 'bg-surface text-gray-400 hover:text-white'
            }`}
          >
            Available Jobs
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'active'
                ? 'bg-primary text-white'
                : 'bg-surface text-gray-400 hover:text-white'
            }`}
          >
            My Jobs
          </button>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'available' ? (
            <motion.div
              key="available"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex flex-wrap gap-2 mb-4">
                <button
                  onClick={() => setSelectedCategory('')}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    !selectedCategory
                      ? 'bg-primary text-white'
                      : 'bg-surface-light text-gray-300'
                  }`}
                >
                  All
                </button>
                {serviceCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as ServiceCategory)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      selectedCategory === cat.id
                        ? 'bg-primary text-white'
                        : 'bg-surface-light text-gray-300'
                    }`}
                  >
                    {cat.icon} {cat.name}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {availableRequests.map((request, index) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    index={index}
                    onClick={() => navigate(`/requests/${request.id}/apply`)}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="active"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {myAcceptedOffers.length === 0 ? (
                <Card variant="elevated" padding="lg" className="text-center">
                  <Briefcase size={40} className="mx-auto text-gray-500 mb-3" />
                  <p className="text-gray-400">No active jobs</p>
                  <Button onClick={() => setActiveTab('available')} className="mt-4">
                    Browse Jobs
                  </Button>
                </Card>
              ) : (
                <div className="space-y-3">
                  {myAcceptedOffers.map((offer, index) => (
                    <Card key={offer.id} variant="default" padding="md">
                      <div className="flex items-center justify-between">
                        <div>
                          <Badge variant="primary">In Progress</Badge>
                          <h3 className="font-semibold text-white mt-2">
                            Request #{offer.requestId}
                          </h3>
                          <p className="text-sm text-gray-400">EGP {offer.price}</p>
                        </div>
                        <Button size="sm" onClick={() => navigate(`/requests/${offer.requestId}`)}>
                          View
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}