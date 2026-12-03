"use client";

import React from "react";

import { ProductQuery } from "@/apiService";
import type { IBackendBrand } from "@/apiService/brand/brandTypes";
import type { IBackendCategory } from "@/apiService/category/categoryTypes";
import Button from "@/components/buttons/Button";
import Input from "@/components/Inputs/Input";
import { useStore } from "@/providers/StoreProvider";

interface ProductEditorProps {
  isOpen: boolean;
  onClose: () => void;
  brands: IBackendBrand[];
  categories: IBackendCategory[];
}

export const ProductEditor: React.FC<ProductEditorProps> = ({
  isOpen,
  onClose,
  brands,
  categories,
}) => {
  const { showToast } = useStore();
  const addProductMut = ProductQuery.useMutationAddProduct();

  const [formData, setFormData] = React.useState({
    title: "",
    description: "",
    price: "",
    model: "",
    display: "Analog",
    color: "Silver",
    movement: "Automatic",
    strapMaterial: "Stainless Steel",
    stockQuantity: "10",
    gstRate: "0",
    brandId: "",
    categoryId: "",
  });

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.price || !formData.model.trim()) {
      showToast("Please fill in required fields.");
      return;
    }

    try {
      await addProductMut.mutateAsync({
        title: formData.title.trim(),
        description: formData.description.trim() || "Luxury watch crafted with precision.",
        price: Number(formData.price),
        model: formData.model.trim(),
        display: formData.display,
        color: formData.color,
        movement: formData.movement,
        strapMaterial: formData.strapMaterial,
        stockQuantity: Number(formData.stockQuantity) || 1,
        gstRate: Number(formData.gstRate) || 0,
        brandId: formData.brandId ? Number(formData.brandId) : undefined,
        categoryId: formData.categoryId ? Number(formData.categoryId) : undefined,
      });

      showToast(`Added ${formData.title} successfully.`);
      onClose();
    } catch {
      showToast("Failed to add product.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <div className="bg-white border border-border-cream rounded-md p-6 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-border-cream">
          <h2 className="text-lg font-bold text-ink">Add New Watch</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-olive hover:text-ink text-sm p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Title *
            </label>
            <Input
              name="title"
              placeholder="e.g. Submariner Date 41mm"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Model *
              </label>
              <Input
                name="model"
                placeholder="e.g. 126610LN"
                value={formData.model}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Price (₹) *
              </label>
              <Input
                type="number"
                name="price"
                placeholder="e.g. 14500"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Brand
              </label>
              <select
                name="brandId"
                value={formData.brandId}
                onChange={handleChange}
                className="w-full text-xs border border-border-cream rounded p-2.5 bg-white text-ink"
              >
                <option value="">Select Brand</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Category
              </label>
              <select
                name="categoryId"
                value={formData.categoryId}
                onChange={handleChange}
                className="w-full text-xs border border-border-cream rounded p-2.5 bg-white text-ink"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Movement
              </label>
              <Input
                name="movement"
                placeholder="e.g. Automatic"
                value={formData.movement}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                Stock Quantity
              </label>
              <Input
                type="number"
                name="stockQuantity"
                value={formData.stockQuantity}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-ink mb-1">
                GST (%)
              </label>
              <Input
                type="number"
                name="gstRate"
                min="0"
                max="100"
                step="0.1"
                value={formData.gstRate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-ink mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={2}
              placeholder="Watch details, dial features, and warranty..."
              value={formData.description}
              onChange={handleChange}
              className="w-full text-xs border border-border-cream rounded p-2.5 bg-white text-ink focus:outline-hidden"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-border-cream">
            <Button type="button" variant="outline" size="small" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              size="small"
              loading={addProductMut.isPending}
            >
              Save Watch
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductEditor;
