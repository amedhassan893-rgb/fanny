import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { Button, OfferCard, Card, Badge } from '@/presentation/components';
import { ArrowLeft, CheckCircle, XCircle, Clock } from 'lucide-react';

export function OffersPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requests, offers, updateRequest } = useAppStore();
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');

  const request = requests.find(r => r.id === id);
  const requestOffers = offers.filter(o => o.requestId === id);

  const filteredOffers = requestOffers.filter(o => filter === 'all' || o.status === filter);

  const handleAccept = (offerId: string) => {
    updateRequest(id!, { status: 'in_progress' });
    navigate('/requests');
  };

  const handleReject = (offerId: string) => {
    // Will handle rejection
  };

  if (!request) {
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <Card variant="elevated" padding="lg" className="text-center">
          <p className="text-gray-400">Request not found</p>
          <Button onClick={() => navigate('/requests')} className="mt-4">
            Back to Requests
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <button
          onClick={() => navigate('/requests')}
          className="flex items-center gap-2 text-gray-400 mb-4 hover:text-white transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>

        <Card variant="elevated" padding="md" className="mb-6">
          <div className="flex items-start justify-between">
            <div>
              <Badge variant="warning" className="mb-2">
                {request.status.replace('_', ' ')}
              </Badge>
              <h1 className="text-xl font-bold text-white">{request.title}</h1>
              <p className="text-sm text-gray-400 mt-1">{request.description}</p>
            </div>
            {request.budget && (
              <span className="text-xl font-bold text-primary">EGP {request.budget}</span>
            )}
          </div>
        </Card>

        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">
            Offers ({requestOffers.length})
          </h2>
          <div className="flex gap-2">
            {(['all', 'pending', 'accepted', 'rejected'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-sm capitalize transition-all ${
                  filter === f
                    ? 'bg-primary text-white'
                    : 'bg-surface text-gray-400 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredOffers.length === 0 ? (
            <Card variant="default" padding="lg" className="text-center">
              <Clock size={40} className="mx-auto text-gray-500 mb-3" />
              <p className="text-gray-400">No offers yet</p>
              <p className="text-sm text-gray-500 mt-1">
                Technicians will send you offers soon
              </p>
            </Card>
          ) : (
            filteredOffers.map((offer, index) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                index={index}
                showActions={request.status === 'pending' && offer.status === 'pending'}
                onAccept={() => handleAccept(offer.id)}
                onReject={() => handleReject(offer.id)}
              />
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}