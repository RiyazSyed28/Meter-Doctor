import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import WorkPostForm from '@/components/admin/WorkPostForm';

const WorkPostsManager = () => {
  const [workPosts, setWorkPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    fetchWorkPosts();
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
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load work posts',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this work post?')) return;

    try {
      const { error } = await supabase
        .from('work_posts')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: 'Success',
        description: 'Work post deleted successfully',
      });

      fetchWorkPosts();
    } catch (error) {
      console.error('Error deleting work post:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete work post',
      });
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingPost(null);
    fetchWorkPosts();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Manage Work Posts</h2>
        <Button onClick={() => setShowForm(true)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Work Post
        </Button>
      </div>

      {showForm && (
        <WorkPostForm
          post={editingPost}
          onClose={handleFormClose}
        />
      )}

      <div className="grid gap-4 mt-6">
        {workPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-slate-900">{post.title}</h3>
                <p className="text-blue-600 font-medium mt-1">{post.category}</p>
                <p className="text-gray-600 mt-2">{post.description}</p>
                <p className="text-sm text-gray-500 mt-3">
                  {new Date(post.created_at).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleEdit(post)}
                  variant="outline"
                  size="sm"
                >
                  <Edit2 className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => handleDelete(post.id)}
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WorkPostsManager;