import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { mockUsers } from '@/infrastructure/data/mockData';
import { Button, Card, Avatar, Badge, Input } from '@/presentation/components';
import { Search, Star, MapPin, Shield, CheckCircle, Award } from 'lucide-react';

export function TechniciansPage() {
  const navigate = useNavigate();
  const { currentUser } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const technicians = mockUsers.filter(u => u.role === 'technician');

  const filteredTechnicians = technicians.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.specialty?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || t.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const specialties = [...new Set(technicians.map(t => t.specialty).filter(Boolean))] as string[];

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <h1 className="text-2xl font-bold text-white mb-6">Technicians</h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                placeholder="Search technicians..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface border border-border rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-6"
        >
          <button
            onClick={() => setSelectedSpecialty('')}
            className={`px-3 py-1.5 rounded-full text-sm transition-all ${
              !selectedSpecialty
                ? 'bg-primary text-white'
                : 'bg-surface-light text-gray-300'
            }`}
          >
            All
          </button>
          {specialties.map((specialty) => (
            <button
              key={specialty}
              onClick={() => setSelectedSpecialty(specialty || '')}
              className={`px-3 py-1.5 rounded-full text-sm transition-all capitalize ${
                selectedSpecialty === specialty
                  ? 'bg-primary text-white'
                  : 'bg-surface-light text-gray-300'
              }`}
            >
              {specialty}
            </button>
          ))}
        </motion.div>

        <div className="space-y-4">
          {filteredTechnicians.map((technician, index) => (
            <motion.div
              key={technician.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card 
                variant="default" 
                padding="md" 
                hover 
                className="cursor-pointer"
                onClick={() => navigate(`/technicians/${technician.id}`)}
              >
                <div className="flex items-start gap-4">
                  <Avatar
                    src={technician.avatar}
                    name={technician.name}
                    size="lg"
                    status={technician.isVerified ? 'online' : undefined}
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white">{technician.name}</h3>
                          {technician.isVerified && (
                            <Badge variant="success" size="sm">
                              <CheckCircle size={10} className="mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-primary capitalize">{technician.specialty}</p>
                      </div>
                      
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-warning">
                          <Star size={14} fill="currentColor" />
                          <span className="font-semibold">{technician.rating?.toFixed(1)}</span>
                        </div>
                        <p className="text-xs text-gray-500">
                          {technician.reviewsCount} reviews
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                      {technician.bio}
                    </p>
                    
                    <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <MapPin size={12} />
                        <span>{technician.address}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}