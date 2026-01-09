import React, { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/customSupabaseClient';
import { Package, Phone, Mail, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [visible, setVisible] = useState(6);
  const [shopDetails, setShopDetails] = useState(null);

  const { toast } = useToast();

  useEffect(() => {
    fetchProducts();
    fetchShopDetails();
  }, []);

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setProductsLoading(false);
    }
  };

  const fetchShopDetails = async () => {
    const { data } = await supabase
      .from('shop_details')
      .select('*')
      .single();
    setShopDetails(data);
  };

  const categories = ['All', ...new Set(products.map(p => p.category).filter(Boolean))];

  const filteredProducts = useMemo(() => {
    return products.filter(p =>
      (filter === 'All' || p.category === filter) &&
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, filter, search]);

  const formatPrice = price =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(price);

  const handleWhatsApp = (productName) => {
    const phone = shopDetails?.phone || '918197930139';
    const msg = encodeURIComponent(
      `Hello Meter Doctor, I want to inquire about "${productName}".`
    );
    window.open(`https://wa.me/${phone}?text=${msg}`, '_blank');
  };

  return (
    <>
      <Helmet>
        <title>Speedometer Parts & Accessories | Meter Doctor</title>
        <meta
          name="description"
          content="Buy speedometer parts, instrument clusters, cables and accessories for bikes and cars."
        />
      </Helmet>

      <div className="min-h-screen bg-slate-50">

        {/* HERO */}
        <section className="bg-gradient-to-r from-slate-900 to-blue-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold"
            >
              Our Products
            </motion.h1>
            <p className="text-blue-200 mt-3">
              Quality speedometer parts for bikes & cars
            </p>
          </div>
        </section>

        {/* SEARCH + FILTER */}
        <section className="py-6 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 text-gray-400 h-4 w-4" />
              <input
                className="pl-10 pr-4 py-2 border rounded-full w-full"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition ${filter === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section className="py-14">
          <div className="max-w-7xl mx-auto px-4">

            {productsLoading ? (
              <div className="flex justify-center py-20">
                <div className="animate-spin h-12 w-12 border-b-2 border-blue-600 rounded-full" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <Package className="h-14 w-14 text-gray-400 mx-auto mb-4" />
                <p>No products found</p>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProducts.slice(0, visible).map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ y: -6, scale: 1.02 }}
                      className="bg-white rounded-xl shadow-lg hover:shadow-2xl overflow-hidden"
                    >
                      <div className="h-48 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                        {product.image_url ? (
                          <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <Package className="h-16 w-16 text-blue-600" />
                        )}
                      </div>

                      <div className="p-6">
                        <span className="text-xs text-blue-600">{product.category}</span>
                        <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
                        <p className="text-gray-600 text-sm mt-2">{product.description}</p>

                        <div className="mt-4 flex items-center justify-between">
                          <div>
                            <p className="text-xl font-bold">{formatPrice(product.price)}</p>
                            <span className={`text-xs ${product.in_stock ? 'text-green-600' : 'text-red-600'
                              }`}>
                              {product.in_stock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleWhatsApp(product.name)}
                            >
                              WhatsApp
                            </Button>
                            <Button size="sm" variant="outline" asChild>
                              <a href={`tel:${shopDetails?.phone || '+918197930139'}`}>
                                Call
                              </a>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {visible < filteredProducts.length && (
                  <div className="text-center mt-10">
                    <Button onClick={() => setVisible(v => v + 6)}>
                      Load More
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-900 text-white py-10">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Meter Doctor. All rights reserved.
            </p>
            <div className="flex justify-center gap-6 mt-4 text-gray-300">
              {shopDetails?.phone && (
                <a href={`tel:${shopDetails.phone}`} className="flex gap-1">
                  <Phone className="h-4 w-4" /> {shopDetails.phone}
                </a>
              )}
              {shopDetails?.email && (
                <a href={`mailto:${shopDetails.email}`} className="flex gap-1">
                  <Mail className="h-4 w-4" /> {shopDetails.email}
                </a>
              )}
            </div>
            <a
              href={`https://wa.me/${(shopDetails?.phone || '8197930139').replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition"
            >
              WhatsApp
            </a>

          </div>
        </footer>
      </div>
    </>
  );
};

export default Products;