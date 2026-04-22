import { ReactNode, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { 
  Home, 
  PlusCircle, 
  Wrench, 
  User, 
  Users, 
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAppStore } from '@/infrastructure/store/useAppStore';

interface LayoutProps {
  children: ReactNode;
}

const navItems = [
  { path: '/home', icon: Home, label: 'Home' },
  { path: '/requests', icon: PlusCircle, label: 'Requests' },
  { path: '/dashboard', icon: Wrench, label: 'Jobs' },
  { path: '/technicians', icon: Users, label: 'Technicians' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { currentUser, logout } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  const filteredNavItems = currentUser?.role === 'technician' 
    ? navItems.filter(item => !['/requests', '/technicians'].includes(item.path))
    : currentUser?.role === 'admin'
    ? navItems.filter(item => !['/dashboard', '/technicians'].includes(item.path))
    : navItems;

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/" className="text-xl font-bold text-primary">
            FixNow
          </Link>
          
          <button 
            className="p-2 hover:bg-surface rounded-lg transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-16 left-0 right-0 z-40 bg-background border-b border-border"
          >
            <div className="p-4 space-y-2">
              {filteredNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={clsx(
                    'flex items-center gap-3 px-4 py-3 rounded-xl transition-colors',
                    location.pathname === item.path
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:bg-surface'
                  )}
                >
                  <item.icon size={20} />
                  <span>{item.label}</span>
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-gray-300 hover:bg-surface transition-colors"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="pt-16 pb-20 px-4">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-lg border-t border-border">
        <div className="flex items-center justify-around py-2 px-4">
          {filteredNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={clsx(
                  'flex flex-col items-center gap-1 p-2 rounded-xl transition-all',
                  isActive ? 'text-primary' : 'text-gray-500'
                )}
              >
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={clsx(
                    'p-2 rounded-xl',
                    isActive ? 'bg-primary/10' : ''
                  )}
                >
                  <item.icon size={22} />
                </motion.div>
                <span className="text-xs">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}