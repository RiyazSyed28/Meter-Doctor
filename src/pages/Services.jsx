import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Gauge, Wrench, Sparkles, Settings, Monitor, Activity } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;
      setServices(data || []);
    } catch (error) {
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (iconName) => {
    const icons = {
      gauge: <Gauge className="h-8 w-8" />,
      wrench: <Wrench className="h-8 w-8" />,
      sparkles: <Sparkles className="h-8 w-8" />,
      settings: <Settings className="h-8 w-8" />,
      monitor: <Monitor className="h-8 w-8" />,
      activity: <Activity className="h-8 w-8" />,
    };
    return icons[iconName] || <Gauge className="h-8 w-8" />;
  };

  return (
    <>
      <Helmet>
        <title>Our Services - Meter Doctor</title>
        <meta name="description" content="Professional speedometer repair, calibration, gauge restoration, and instrument cluster services for cars and motorcycles." />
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
              <h1 className="text-5xl font-bold mb-4">Our Services</h1>
              <p className="text-xl text-blue-200">Professional speedometer and gauge services</p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
                  >
                    <div className="text-blue-600 mb-4">
                      {getIcon(service.icon)}
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                   
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Process Section */}
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Process</h2>
              <p className="text-lg text-gray-600">Simple, transparent, and professional</p>
            </motion.div>

            <div className="grid md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Diagnosis', description: 'Free inspection and detailed quote' },
                { step: '02', title: 'Repair', description: 'Expert repair using quality parts' },
                { step: '03', title: 'Testing', description: 'Thorough testing and calibration' },
                { step: '04', title: 'Delivery', description: 'Fast turnaround and guarantee' },
              ].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-blue-600 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-4">Need a Service?</h2>
              <p className="text-xl mb-8 text-blue-100">
                Contact us today for expert speedometer repair and calibration
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;