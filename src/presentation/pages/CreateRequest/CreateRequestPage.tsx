import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { serviceCategories, mockRequests } from '@/infrastructure/data/mockData';
import { Button, Input, TextArea, Select, Card } from '@/presentation/components';
import { ServiceCategory } from '@domain/entities/ServiceRequest';
import { MapPin, Camera, Calendar, DollarSign } from 'lucide-react';

export function CreateRequestPage() {
  const navigate = useNavigate();
  const { currentUser, addRequest } = useAppStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    category: '' as ServiceCategory | '',
    title: '',
    description: '',
    address: '',
    budget: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newRequest = {
      id: String(mockRequests.length + 1),
      customerId: currentUser?.id || '1',
      customerName: currentUser?.name || 'Demo User',
      category: formData.category as ServiceCategory,
      title: formData.title,
      description: formData.description,
      images: [],
      address: formData.address,
      location: { lat: 30.0444, lng: 31.2357 },
      status: 'pending' as const,
      createdAt: new Date(),
      budget: formData.budget ? Number(formData.budget) : undefined,
    };

    setTimeout(() => {
      addRequest(newRequest);
      navigate('/requests');
    }, 1000);
  };

  const categoryOptions = serviceCategories.map(c => ({
    value: c.id,
    label: `${c.icon} ${c.name}`,
  }));

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl mx-auto"
      >
        <h1 className="text-2xl font-bold text-white mb-6">Create Request</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="text-sm font-medium text-gray-300 mb-3 block">Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {serviceCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat.id as ServiceCategory })}
                  className={`p-3 rounded-xl border transition-all ${
                    formData.category === cat.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-gray-500'
                  }`}
                >
                  <span className="text-2xl block mb-1">{cat.icon}</span>
                  <span className="text-xs text-gray-300">{cat.name}</span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Input
              label="Title"
              placeholder="Brief description of your issue"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <TextArea
              label="Description"
              placeholder="Describe the problem in detail..."
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Input
              label="Location"
              placeholder="Your address"
              icon={<MapPin size={18} />}
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Input
              label="Budget (Optional)"
              type="number"
              placeholder="Your budget in EGP"
              icon={<DollarSign size={18} />}
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card variant="outline" padding="md">
              <div className="flex items-center gap-3 text-gray-400">
                <Camera size={20} />
                <span>Add photos (coming soon)</span>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={isSubmitting}
              disabled={!formData.category || !formData.title || !formData.description}
            >
              Post Request
            </Button>
          </motion.div>
        </form>
      </motion.div>
    </div>
  );
}