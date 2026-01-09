
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProductsManager from '@/components/admin/ProductsManager';
import ServicesManager from '@/components/admin/ServicesManager';
import WorkPostsManager from '@/components/admin/WorkPostsManager';
import ShopDetailsManager from '@/components/admin/ShopDetailsManager';

const AdminDashboard = () => {
  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Meter Doctor</title>
        <meta name="description" content="Manage products, services, work posts, and shop details" />
      </Helmet>

      <div className="min-h-screen bg-slate-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold text-slate-900 mb-8">Admin Dashboard</h1>

            <Tabs defaultValue="products" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="products">Products</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="work">Work Posts</TabsTrigger>
                <TabsTrigger value="shop">Shop Details</TabsTrigger>
              </TabsList>

              <TabsContent value="products">
                <ProductsManager />
              </TabsContent>

              <TabsContent value="services">
                <ServicesManager />
              </TabsContent>

              <TabsContent value="work">
                <WorkPostsManager />
              </TabsContent>

              <TabsContent value="shop">
                <ShopDetailsManager />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;