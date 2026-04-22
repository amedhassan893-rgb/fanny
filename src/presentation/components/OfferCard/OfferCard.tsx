import { motion } from 'framer-motion';
import { Offer } from '@domain/entities/Offer';
import { Card } from '../Card/Card';
import { Avatar } from '../Avatar/Avatar';
import { Button } from '../Button/Button';
import { Badge } from '../Badge/Badge';
import { Star, Clock, Check, X } from 'lucide-react';

interface OfferCardProps {
  offer: Offer;
  onAccept?: () => void;
  onReject?: () => void;
  showActions?: boolean;
  index?: number;
}

const statusIcons: Record<string, React.ReactNode> = {
  accepted: <Check size={14} />,
  rejected: <X size={14} />,
};

const statusVariants: Record<string, 'success' | 'error' | 'warning'> = {
  accepted: 'success',
  rejected: 'error',
  pending: 'warning',
};

export function OfferCard({ offer, onAccept, onReject, showActions = false, index = 0 }: OfferCardProps) {
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card variant="default" padding="md">
        <div className="flex items-start gap-4">
          <Avatar 
            src={offer.technicianAvatar} 
            name={offer.technicianName}
            size="lg"
          />
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="font-semibold text-white">
                  {offer.technicianName}
                </h4>
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1 text-warning">
                    <Star size={14} fill="currentColor" />
                    <span>{offer.technicianRating.toFixed(1)}</span>
                  </div>
                  <span className="text-gray-500">•</span>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock size={14} />
                    <span>{offer.estimatedDays} days</span>
                  </div>
                </div>
              </div>
              
              {offer.status !== 'pending' ? (
                <Badge variant={statusVariants[offer.status]}>
                  {statusIcons[offer.status]}
                  <span className="ml-1 capitalize">{offer.status}</span>
                </Badge>
              ) : (
                <span className="text-xl font-bold text-primary">
                  EGP {offer.price}
                </span>
              )}
            </div>
            
            {offer.message && (
              <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                {offer.message}
              </p>
            )}
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">
                {formatDate(offer.createdAt)}
              </span>
              
              {showActions && offer.status === 'pending' && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onReject}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={onAccept}
                  >
                    Accept
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}