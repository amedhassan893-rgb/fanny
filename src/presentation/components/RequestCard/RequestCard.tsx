import { motion } from 'framer-motion';
import { ServiceRequest } from '@domain/entities/ServiceRequest';
import { Card } from '../Card/Card';
import { Badge } from '../Badge/Badge';
import { Avatar } from '../Avatar/Avatar';
import { MapPin, Calendar, Image, Clock } from 'lucide-react';

interface RequestCardProps {
  request: ServiceRequest;
  onClick?: () => void;
  index?: number;
}

const categoryColors: Record<string, string> = {
  plumbing: 'text-blue-400',
  carpentry: 'text-amber-400',
  electrical: 'text-yellow-400',
  painting: 'text-purple-400',
  ac: 'text-cyan-400',
  appliances: 'text-green-400',
  other: 'text-gray-400',
};

const categoryIcons: Record<string, string> = {
  plumbing: '🔧',
  carpentry: '🪵',
  electrical: '⚡',
  painting: '🎨',
  ac: '❄️',
  appliances: '🔌',
  other: '🔨',
};

const statusVariants: Record<string, 'default' | 'success' | 'warning' | 'error'> = {
  pending: 'warning',
  in_progress: 'default',
  completed: 'success',
  cancelled: 'error',
};

export function RequestCard({ request, onClick, index = 0 }: RequestCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card 
        variant="default" 
        padding="none"
        hover
        className="cursor-pointer overflow-hidden"
        onClick={onClick}
      >
        <div className="relative">
          {request.images[0] && (
            <img 
              src={request.images[0]} 
              alt={request.title}
              className="w-full h-40 object-cover"
            />
          )}
          <div className="absolute top-3 left-3">
            <Badge variant={statusVariants[request.status]}>
              {request.status.replace('_', ' ')}
            </Badge>
          </div>
          <div className="absolute top-3 right-3">
            <span className="text-2xl">{categoryIcons[request.category]}</span>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-white mb-2 line-clamp-1">
            {request.title}
          </h3>
          
          <p className="text-sm text-gray-400 mb-3 line-clamp-2">
            {request.description}
          </p>
          
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <MapPin size={14} />
              <span className="truncate">{request.address.split(',')[0]}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={14} />
              <span>{formatDate(request.createdAt)}</span>
            </div>
            {request.images.length > 0 && (
              <div className="flex items-center gap-1">
                <Image size={14} />
                <span>{request.images.length}</span>
              </div>
            )}
          </div>
          
          {request.budget && (
            <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
              <span className="text-sm text-gray-400">Budget</span>
              <span className="font-semibold text-primary">EGP {request.budget}</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}