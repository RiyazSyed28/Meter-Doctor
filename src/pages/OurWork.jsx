import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import { Gauge, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const OurWork = () => {
  const [workPosts, setWorkPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [shopDetails, setShopDetails] = useState(null);


  useEffect(() => {
    fetchWorkPosts();
    fetchShopDetails();
  }, []);

  const fetchWorkPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('work_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setWorkPosts(data || []);
    } catch (error) {
      console.error('Error fetching work posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchShopDetails = async () => {
    try {
      const { data, error } = await supabase.from('shop_details').select('*').single();
      if (error) throw error;
      setShopDetails(data);
    } catch (error) {
      console.error('Error fetching shop details:', error);
    }
  };

  const categories = ['All', ...new Set(workPosts.map(post => post.category))];

  const filteredPosts = filter === 'All'
    ? workPosts
    : workPosts.filter(post => post.category === filter);

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;

    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/;
    const match = url.match(regExp);

    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };

  return (
    <>
      <Helmet>
        <title>Our Work - Meter Doctor</title>
        <meta name="description" content="View our portfolio of speedometer repairs, calibrations, and restorations. See before and after examples of our professional work." />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-5xl font-bold mb-4">Our Work</h1>
              <p className="text-xl text-blue-200">See our latest repairs and restorations</p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${filter === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Work Grid */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <Gauge className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No work posts available yet.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
                  >
                    <div className="grid ">
                     
                      <div className="bg-gradient-to-br from-green-100 to-green-200 h-40 rounded flex items-center justify-center ">
                        <div className="text-center">
                          {post.videoUrl && (
                            <iframe
                              src={getYouTubeEmbedUrl(post.videoUrl)}
                              title="Work Video"
                              className="w-full h-40 rounded"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          )}

                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <span className="text-sm text-blue-600 font-medium">{post.category}</span>
                      <h3 className="text-xl font-semibold text-slate-900 mt-2 mb-3">{post.title}</h3>
                      <p className="text-gray-600">{post.description}</p>
                      <p className="text-sm text-gray-500 mt-4">
                        {new Date(post.created_at).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer Section */}
        <footer className="bg-slate-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
              <div className="mb-4 md:mb-0">
                <span className="text-2xl font-bold">Meter<span className="text-blue-400">Doctor</span></span>
              </div>
              <nav className="flex space-x-4">
                <Link to="/" className="text-gray-300 hover:text-blue-400 transition-colors">Home</Link>
                <Link to="/services" className="text-gray-300 hover:text-blue-400 transition-colors">Services</Link>
                <Link to="/contact" className="text-gray-300 hover:text-blue-400 transition-colors">Contact</Link>
              </nav>
            </div>
            <div className="border-t border-slate-700 pt-8 text-gray-400 text-sm">
              <p>&copy; {new Date().getFullYear()} Meter Doctor. All rights reserved.</p>
              <div className="flex justify-center space-x-4 mt-4">
                {shopDetails?.phone && (
                  <a href={`tel:${shopDetails.phone}`} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                    <Phone className="h-4 w-4" /> <span>{shopDetails.phone}</span>
                  </a>
                )}
                {shopDetails?.email && (
                  <a href={`mailto:${shopDetails.email}`} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                    <Mail className="h-4 w-4" /> <span>{shopDetails.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default OurWork;