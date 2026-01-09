import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Gauge, Phone } from 'lucide-react';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { supabase } from '@/lib/customSupabaseClient'; // Import supabase to fetch shop details

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();
  const [shopDetails, setShopDetails] = useState(null);

  useEffect(() => {
    const fetchShopDetails = async () => {
      const { data, error } = await supabase.from('shop_details').select('phone').single();
      if (data) setShopDetails(data);
      if (error) console.error("Error fetching shop details:", error);
    };
    fetchShopDetails();
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/our-work', label: 'Our Work' },
    { path: '/products', label: 'Products' },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Gauge className="h-8 w-8 text-blue-400 group-hover:rotate-12 transition-transform" />
            <span className="text-xl font-bold">Meter Doctor</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 py-2 text-sm font-medium transition-colors hover:text-blue-400 ${
                  isActive(link.path) ? 'text-blue-400' : 'text-white'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
            {user && (
              <>
                <Link
                  to="/admin/dashboard"
                  className="px-3 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
                >
                  Dashboard
                </Link>
                <Button
                  onClick={signOut}
                  variant="outline"
                  size="sm"
                  className="text-white border-white hover:bg-white hover:text-slate-900"
                >
                  Logout
                </Button>
              </>
            )}
            {shopDetails?.phone && (
              <a href={`tel:${shopDetails.phone}`} className="flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors ml-4">
                <Phone className="h-4 w-4" /> Call Us
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md hover:bg-slate-800 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden py-4 border-t border-slate-800"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 text-sm font-medium transition-colors hover:text-blue-400 ${
                  isActive(link.path) ? 'text-blue-400' : 'text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {user && (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
                >
                  Logout
                </button>
              </>
            )}
            {shopDetails?.phone && (
              <a href={`tel:${shopDetails.phone}`} className="block px-3 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors">
                <Phone className="h-4 w-4 inline-block mr-2" /> Call Us
              </a>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;