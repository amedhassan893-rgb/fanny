import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAppStore } from '@/infrastructure/store/useAppStore';
import { serviceCategories, mockRequests } from '@/infrastructure/data/mockData';
import { Button, Card, RequestCard } from '@/presentation/components';
import { Shield, Clock, Star, ArrowRight, Zap } from 'lucide-react';

export function HomePage() {
  const { currentUser, isAuthenticated } = useAppStore();

  const features = [
    {
      icon: Shield,
      title: 'Verified Technicians',
      description: 'All technicians are vetted and verified for quality',
    },
    {
      icon: Clock,
      title: 'Quick Response',
      description: 'Get multiple offers within hours, not days',
    },
    {
      icon: Star,
      title: 'Transparent Reviews',
      description: 'Real reviews from real customers',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative overflow-hidden py-16 px-4"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent"
        />
        
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Home Repairs Made{' '}
            <span className="text-primary">Easy</span>
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-400 mb-8"
          >
            Connect with trusted professionals for all your home repair needs.
            Get quotes, compare prices, and hire with confidence.
          </motion.p>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {!isAuthenticated ? (
              <>
                <Link to="/login">
                  <Button size="lg" fullWidth>
                    Get Started
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="outline" size="lg" fullWidth>
                    I'm a Technician
                  </Button>
                </Link>
              </>
            ) : (
              <Link to="/requests/create">
                <Button size="lg" fullWidth>
                  Create Request
                </Button>
              </Link>
            )}
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2"
        >
          <Zap className="w-6 h-6 text-primary animate-pulse" />
        </motion.div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-12 px-4"
      >
        <h2 className="text-2xl font-bold text-white text-center mb-8">
          Our Services
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {serviceCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                variant="elevated"
                padding="md"
                hover
                className="cursor-pointer text-center"
              >
                <span className="text-3xl block mb-2">{category.icon}</span>
                <h3 className="font-semibold text-white text-sm">
                  {category.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {category.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-12 px-4"
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card variant="default" padding="md">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-12 px-4"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">
            Recent Requests
          </h2>
          <Link to="/requests" className="text-primary flex items-center gap-1">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockRequests.slice(0, 4).map((request, index) => (
            <RequestCard
              key={request.id}
              request={request}
              index={index}
            />
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 px-4"
      >
        <Card variant="elevated" padding="lg" className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-gray-400 mb-6">
            Join thousands of satisfied customers who found the right technician for their needs.
          </p>
          {!isAuthenticated ? (
            <Link to="/login">
              <Button size="lg">Create Free Account</Button>
            </Link>
          ) : (
            <Link to="/requests/create">
              <Button size="lg">Post a Request</Button>
            </Link>
          )}
        </Card>
      </motion.section>
    </div>
  );
}