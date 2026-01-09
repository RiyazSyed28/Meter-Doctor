import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Award, Clock, Users, Wrench } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';

const About = () => {
  const [shopDetails, setShopDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShopDetails();
  }, []);

  const fetchShopDetails = async () => {
    try {
      const { data, error } = await supabase
        .from('shop_details')
        .select('*')
        .single();

      if (error) throw error;
      setShopDetails(data);
    } catch (error) {
      console.error('Error fetching shop details:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { icon: <Award className="h-8 w-8" />, value: '5+', label: 'Years Experience' },
    { icon: <Users className="h-8 w-8" />, value: '3000+', label: 'Happy Customers' },
    { icon: <Wrench className="h-8 w-8" />, value: '5000+', label: 'Repairs Completed' },
    // { icon: <Clock className="h-8 w-8" />, value: '10:00AM - 8:00PM', label: 'Average Timings' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>About Us - Meter Doctor</title>
        <meta name="description" content="Learn about Meter Doctor's experienced team, our mission, and why we're the trusted choice for speedometer repair and calibration services." />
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
              <h1 className="text-5xl font-bold mb-4">About Meter Doctor</h1>
              <p className="text-xl text-blue-200">Your trusted speedometer repair specialists</p>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
                <div className="prose prose-lg text-gray-600">
                  <p className="mb-4">
                    {shopDetails?.about_text || 'Meter Doctor is your trusted destination for professional speedometer repair and calibration services. Built on years of hands-on experience in automotive and motorcycle instrument repair, we are dedicated to restoring precision and reliability to every vehicle we work on.'}
                  </p>
                  <p className="mb-4">
                    Accurate speedometer readings are essential—not just for safety, but also for legal compliance and confident driving. At Meter Doctor, we use state-of-the-art diagnostic equipment combined with expert craftsmanship to ensure every repair meets the highest standards of accuracy and durability.
                  </p>
                  <p>
                    Leading our workshop is <b>Syed Zahid Hussain</b>, our Lead Technician, who brings over 5 years of specialized experience in speedometer repair and calibration. His commitment to quality workmanship and attention to detail has earned the trust of countless customers—something proudly reflected in our positive Google reviews.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <img alt="Meter Doctor workshop interior" src="https://images.unsplash.com/photo-1551522435-a13afa10f103" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-slate-900 mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technician Section */}
        {shopDetails?.technician_name && (
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl font-bold text-slate-900 mb-4">Meet Our Expert</h2>
                <p className="text-lg text-gray-600">Certified and experienced technicians</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-3xl mx-auto bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg shadow-lg"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center flex-shrink-0">
                    <img src="https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxDiUyxBgC1t64XXFOnEt0nRU96-farnC6HUTJFtlHvzOEKv0EDRX7RUxesJPrRtnflDlbHv4ozG8RIs5XqZOY7ADvmGKAC9ys8jFSnJD7nKVR53RVPTWMEI7ikW6y-guN09f_Fs2Vc2KU=s680-w680-h510-rw" className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-200 to-blue-400 flex items-center justify-center flex-shrink-0" />
                   
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{shopDetails.technician_name}</h3>
                    <p className="text-blue-600 font-medium mb-4">Lead Technician</p>
                    <p className="text-gray-600">{shopDetails.technician_bio}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Contact Info Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid md:grid-cols-3 gap-8 text-center"
            >
              <div>
                <h3 className="text-xl font-semibold mb-2">Location</h3>
                <p className="text-blue-100">{shopDetails?.address || 'Visit us for expert service'}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Hours</h3>
                <p className="text-blue-100">{shopDetails?.opening_hours || 'Contact us for hours'}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Contact</h3>
                <p className="text-blue-100">{shopDetails?.phone}</p>
                <p className="text-blue-100">{shopDetails?.email}</p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;