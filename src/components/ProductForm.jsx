import React, { useState, useEffect } from 'react';
import { SparklesIcon } from '@heroicons/react/24/outline';

/**
 * ProductForm Component - Formular zum Erstellen/Bearbeiten von Produkten
 */

const ProductForm = ({ initialProduct = null, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    ...initialProduct,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialProduct) {
      setFormData({
        name: initialProduct.name || '',
        sku: initialProduct.sku || '',
        description: initialProduct.description || '',
        category: initialProduct.category || '',
        price: initialProduct.price || '',
        stock: initialProduct.stock || '',
      });
    }
  }, [initialProduct]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Produktname ist erforderlich';
    }

    if (!formData.sku.trim()) {
      newErrors.sku = 'SKU ist erforderlich';
    }

    if (!formData.price || parseFloat(formData.price) < 0) {
      newErrors.price = 'Gültiger Preis erforderlich';
    }

    if (!formData.stock || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Gültiger Lagerbestand erforderlich';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    onSubmit({
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <SparklesIcon className="w-6 h-6 text-cyan-400" />
          <h2 className="text-2xl font-bold text-white">
            {initialProduct ? 'Produkt bearbeiten' : 'Neues Produkt'}
          </h2>
        </div>

        {/* Produktname */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Produktname *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="z.B. Premium Laptop"
            className={`w-full px-4 py-2 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition ${
              errors.name
                ? 'border-red-500 focus:ring-red-500/50'
                : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-400">{errors.name}</p>
          )}
        </div>

        {/* SKU & Kategorie */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              SKU (Lagerverwaltungscode) *
            </label>
            <input
              type="text"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              placeholder="z.B. PROD-001"
              className={`w-full px-4 py-2 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition ${
                errors.sku
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
              }`}
            />
            {errors.sku && (
              <p className="mt-1 text-sm text-red-400">{errors.sku}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Kategorie
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition"
            >
              <option value="">-- Wählen --</option>
              <option value="Elektronik">Elektronik</option>
              <option value="Kleidung">Kleidung</option>
              <option value="Möbel">Möbel</option>
              <option value="Lebensmittel">Lebensmittel</option>
              <option value="Sonstiges">Sonstiges</option>
            </select>
          </div>
        </div>

        {/* Beschreibung */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-300 mb-2">
            Beschreibung
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Beschreibe dein Produkt..."
            rows="4"
            className="w-full px-4 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition resize-none"
          />
        </div>

        {/* Preis & Lagerbestand */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Preis (EUR) *
            </label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0,00"
              step="0.01"
              min="0"
              className={`w-full px-4 py-2 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition ${
                errors.price
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
              }`}
            />
            {errors.price && (
              <p className="mt-1 text-sm text-red-400">{errors.price}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Lagerbestand *
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="0"
              min="0"
              className={`w-full px-4 py-2 bg-slate-700/50 border rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition ${
                errors.stock
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-slate-600 focus:border-cyan-500 focus:ring-cyan-500/20'
              }`}
            />
            {errors.stock && (
              <p className="mt-1 text-sm text-red-400">{errors.stock}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Wird gespeichert...
            </>
          ) : (
            <>{initialProduct ? '✏️ Aktualisieren' : '➕ Erstellen'}</>
          )}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
