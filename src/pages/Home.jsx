import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Gauge, Wrench, Award, Clock } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import GoogleReviews from '../components/GoogleReviews';
const Home = () => {
  const [shopDetails, setShopDetails] = useState(null);
  const [recentWork, setRecentWork] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      const [detailsResponse, workResponse] = await Promise.all([supabase.from('shop_details').select('*').single(), supabase.from('work_posts').select('*').order('created_at', {
        ascending: false
      }).limit(3)]);
      if (detailsResponse.data) setShopDetails(detailsResponse.data);
      if (workResponse.data) setRecentWork(workResponse.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };
  const features = [{
    icon: <Gauge className="h-8 w-8" />,
    title: 'Expert Calibration',
    description: 'Precision speedometer calibration for accurate readings'
  }, {
    icon: <Wrench className="h-8 w-8" />,
    title: 'Professional Repair',
    description: 'Complete instrument cluster and gauge repair services'
  }, {
    icon: <Award className="h-8 w-8" />,
    title: 'Quality Guaranteed',
    description: 'All work backed by our satisfaction guarantee'
  }, {
    icon: <Clock className="h-8 w-8" />,
    title: 'Fast Turnaround',
    description: 'Quick service to get you back on the road'
  }];

  const getYouTubeEmbedUrl = (url) => {
    if (!url) return null;

    const regExp =
      /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/;
    const match = url.match(regExp);

    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };
  return <>
    <Helmet>
      <title>Meter Doctor - Professional Speedometer Repair & Calibration</title>
      <meta name="description" content="Expert speedometer repair, calibration, and instrument cluster services for cars and motorcycles. Professional, reliable, and guaranteed work." />
    </Helmet>

    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center"> {/* Adjusted gap */}
            <motion.div initial={{
              opacity: 0,
              x: -50
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.6
            }}>
              <h1 className="text-5xl font-bold mb-6">
                {shopDetails?.shop_name || 'Meter Doctor'}
              </h1>
              <p className="text-xl text-blue-200 mb-8">
                {shopDetails?.tagline || 'Professional Speedometer Repair & Calibration'}
              </p>
              <p className="text-lg mb-8 text-gray-300">At Meter Doctor, our passion lies in keeping your vehicle's speedometer functioning at its best. Conveniently nestled at No A-6, 26th Main, 30th B Cross, Tilak Nagar in Bengaluru, we stand as the local experts in all matters related to speedometers. From troubleshooting issues like blank displays to malfunctioning speed readings and petrol gauge inconsistencies, no problem is too big or too small for our skilled technicians. And with a commitment to excellence, every repair performed by Meter Doctor comes with a comprehensive 31-day warranty for your peace of mind, ensuring that your vehicle operates at its optimal potential on every journey.</p>
              <div className="flex gap-4">
                <Link to="/services">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Our Services <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-slate-900">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div initial={{
              opacity: 0,
              x: 50
            }} animate={{
              opacity: 1,
              x: 0
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="relative flex justify-center" // Added flex and justify-center to center the image
            >
              <img alt="Professional speedometer repair service" src="https://images.unsplash.com/photo-1590468891187-02195f16f44e" className="max-h-[350px] md:max-h-[450px] w-auto rounded-xl shadow-xl" // Reduced max height and added styling
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Choose Meter Doctor?</h2>
            <p className="text-lg text-gray-600">Professional expertise and guaranteed quality</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => <motion.div key={index} initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.1
            }} className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>)}
          </div>
        </div>
      </section>

      {/* Recent Work Section */}
      {!loading && recentWork.length > 0 && <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }} className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Recent Work</h2>
            <p className="text-lg text-gray-600">See our latest projects and repairs</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {recentWork.map((work, index) => <motion.div key={work.id} initial={{
              opacity: 0,
              y: 30
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.1
            }} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center overflow-hidden">
                {work.videoUrl && (
                  <iframe
                    src={getYouTubeEmbedUrl(work.videoUrl)}
                    title={work.title}
                    className="w-full h-48 rounded"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}

              </div>
              <div className="p-6">
                <span className="text-sm text-blue-600 font-medium">{work.category}</span>
                <h3 className="text-xl font-semibold text-slate-900 mt-2 mb-3">{work.title}</h3>
                <p className="text-gray-600">{work.description}</p>
              </div>
            </motion.div>)}
          </div>

          <div className="text-center">
            <Link to="/our-work">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white"> {/* Changed button style */}
                View All Work <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>}
           <GoogleReviews />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            duration: 0.6
          }}>
            <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us today for a free quote on your speedometer repair
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <a
        href={`https://wa.me/${(shopDetails?.phone || '8197930139').replace(/\D/g, '')}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition"
      >
        WhatsApp
      </a>
    </div>
  </>;
};
export default Home;