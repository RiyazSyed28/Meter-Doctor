import React, { useState } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/lib/customSupabaseClient';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const ProductForm = ({ product, onClose }) => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: product?.name || '',
    description: product?.description || '',
    price: product?.price || '',
    category: product?.category || '',
    in_stock: product?.in_stock ?? true,
    image_url: product?.image_url || '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Upload image to Supabase Storage
  const uploadImage = async () => {
    if (!imageFile) return formData.image_url;

    const fileName = `product-${Date.now()}-${imageFile.name}`;

    const { error } = await supabase.storage
      .from('product-images')
      .upload(fileName, imageFile);

    if (error) throw error;

    const { data } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);

    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const imageUrl = await uploadImage();

      const payload = {
        ...formData,
        image_url: imageUrl,
        price: Number(formData.price),
        updated_at: new Date().toISOString(),
      };

      if (product) {
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', product.id);

        if (error) throw error;

        toast({ title: 'Product updated successfully' });
      } else {
        const { error } = await supabase
          .from('products')
          .insert([payload]);

        if (error) throw error;

        toast({ title: 'Product created successfully' });
      }

      onClose();
    } catch (err) {
      console.error(err);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save product',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold">
          {product ? 'Edit Product' : 'Add Product'}
        </h3>
        <button onClick={onClose}>
          <X />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Name */}
        <input
          type="text"
          placeholder="Product name"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg"
        />

        {/* Description */}
        <textarea
          placeholder="Product description"
          required
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-2 border rounded-lg resize-none"
        />

        {/* Price & Category */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            placeholder="Price ₹"
            required
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            placeholder="Category"
            required
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="px-4 py-2 border rounded-lg"
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block mb-2 font-medium">Product Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
          />

          {formData.image_url && (
            <img
              src={formData.image_url}
              alt="Preview"
              className="h-32 mt-3 rounded-lg border"
            />
          )}
        </div>

        {/* Stock */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.in_stock}
            onChange={(e) =>
              setFormData({ ...formData, in_stock: e.target.checked })
            }
          />
          In Stock
        </label>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <Button type="submit" disabled={loading} className="flex-1">
            {loading ? 'Saving...' : 'Save Product'}
          </Button>
          <Button type="button" variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
        </div>

      </form>
    </div>
  );
};

export default ProductForm;