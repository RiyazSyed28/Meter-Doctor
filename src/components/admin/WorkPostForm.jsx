import React, { useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const WorkPostForm = ({ post, onClose }) => {
  const [formData, setFormData] = useState({
    title: post?.title || '',
    description: post?.description || '',
    category: post?.category || '',
    videoUrl: post?.videoUrl || '',
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (
      formData.videoUrl &&
      !formData.videoUrl.includes("youtube.com") &&
      !formData.videoUrl.includes("youtu.be")
    ) {
      toast({
        variant: "destructive",
        title: "Invalid Video Link",
        description: "Please enter a valid YouTube URL",
      });
      setLoading(false);
      return;
    }


    try {
      if (post) {
        const { error } = await supabase
          .from('work_posts')
          .update({
            ...formData,
            updated_at: new Date().toISOString(),
          })
          .eq('id', post.id);

        if (error) throw error;

        toast({
          title: 'Success',
          description: 'Work post updated successfully',
        });
      } else {
        const { error } = await supabase
          .from('work_posts')
          .insert([formData]);

        if (error) throw error;

        toast({
          title: 'Success',
          description: 'Work post created successfully',
        });
      }

      onClose();
    } catch (error) {
      console.error('Error saving work post:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save work post',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg mb-6 border-2 border-blue-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-slate-900">
          {post ? 'Edit Work Post' : 'Add New Work Post'}
        </h3>
        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
          <X className="h-6 w-6" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            type="url"
            placeholder="https://www.youtube.com/watch?v=xxxx"
            value={formData.videoUrl}
            onChange={(e) =>
              setFormData({ ...formData, videoUrl: e.target.value })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <input
            type="text"
            required
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="e.g., Restoration, Calibration, Repair"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700">
            {loading ? 'Saving...' : post ? 'Update Post' : 'Create Post'}
          </Button>
          <Button type="button" onClick={onClose} variant="outline" className="flex-1">
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
};

export default WorkPostForm;