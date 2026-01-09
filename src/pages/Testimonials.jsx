import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Testimonials = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ client_name: '', content: '', rating: 5 });
  const { toast } = useToast();

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const { data } = await supabase.from('testimonials').select('*').eq('approved', true).order('created_at', { ascending: false });
    if (data) setReviews(data);
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from('testimonials').insert([newReview]);
    if (!error) {
      toast({ title: "Review Submitted", description: "Thanks! Your review is pending approval." });
      setShowForm(false);
      setNewReview({ client_name: '', content: '', rating: 5 });
    }
  };

  return (
    <>
      <Helmet>
        <title>Client Reviews - Meter Doctor</title>
      </Helmet>
      
      <div className="min-h-screen bg-slate-50 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-slate-900 mb-4">What Our Customers Say</h1>
            <p className="text-lg text-slate-600 mb-8">Trusted by thousands of drivers nationwide.</p>
            <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700">
              Write a Review
            </Button>
          </div>

          {showForm && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="max-w-lg mx-auto bg-white p-8 rounded-xl shadow-lg mb-16 overflow-hidden"
            >
              <h3 className="text-xl font-bold mb-4">Share Your Experience</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  required
                  placeholder="Your Name"
                  className="w-full p-3 border rounded-lg"
                  value={newReview.client_name}
                  onChange={e => setNewReview({...newReview, client_name: e.target.value})}
                />
                <textarea
                  required
                  placeholder="Your Review"
                  className="w-full p-3 border rounded-lg"
                  rows={4}
                  value={newReview.content}
                  onChange={e => setNewReview({...newReview, content: e.target.value})}
                />
                <div className="flex items-center gap-2">
                  <span className="text-sm text-slate-600">Rating:</span>
                  <select 
                    className="p-2 border rounded"
                    value={newReview.rating}
                    onChange={e => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                  >
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                  </select>
                </div>
                <Button type="submit" className="w-full">Submit Review</Button>
              </form>
            </motion.div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-blue-100" />
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 mb-6 leading-relaxed relative z-10">"{review.content}"</p>
                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                    {review.client_name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{review.client_name}</h4>
                    <p className="text-xs text-slate-500">
                      {new Date(review.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Testimonials;