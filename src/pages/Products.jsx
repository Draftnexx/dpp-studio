import React, { useState } from 'react';
import Layout from '../components/Layout';
import ProductList from '../components/ProductList';
import { useProducts } from '../hooks/useProducts';
import { useNavigate } from 'react-router-dom';
import { makeProductPublic } from '../services/productService';

/**
 * Products Page - Produktlisten-Seite
 */

const Products = () => {
  const navigate = useNavigate();
  const { products, loading, removeProduct } = useProducts();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [showShareConfirm, setShowShareConfirm] = useState(null);

  // ✅ Produkt bearbeiten
  const handleEdit = (product) => {
    navigate(`/product/${product.id}`, { state: { editMode: true } });
  };

  // ✅ Produkt löschen (mit Bestätigung)
  const handleDeleteConfirm = (productId) => {
    setShowDeleteConfirm(productId);
  };

  const confirmDelete = async () => {
    if (showDeleteConfirm) {
      await removeProduct(showDeleteConfirm);
      setShowDeleteConfirm(null);
    }
  };

  // ✅ Produkt teilen (öffentlich machen)
  const handleShare = (product) => {
    setShowShareConfirm(product);
  };

  const confirmShare = async () => {
    if (showShareConfirm) {
      const publicUrl = `${window.location.origin}/product-pass/${showShareConfirm.id}`;
      
      // Mache Produkt öffentlich
      await makeProductPublic(showShareConfirm.id);
      
      // Kopiere Link in Zwischenablage
      navigator.clipboard.writeText(publicUrl);
      alert('Produkt ist jetzt öffentlich! Link wurde kopiert.');
      setShowShareConfirm(null);
    }
  };

  return (
    <Layout title="Meine Produkte" subtitle="Verwalte alle deine Produkte">
      <ProductList
        products={products}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDeleteConfirm}
        onShare={handleShare}
      />

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-sm">
            <h3 className="text-lg font-bold text-white mb-2">Bestätigung</h3>
            <p className="text-slate-300 mb-6">
              Möchtest du dieses Produkt wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
              >
                Abbrechen
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Löschen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Confirmation Modal */}
      {showShareConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 max-w-sm">
            <h3 className="text-lg font-bold text-white mb-2">Produkt Teilen</h3>
            <p className="text-slate-300 mb-6">
              Möchtest du das Produkt &quot;{showShareConfirm.name}&quot; öffentlich machen? Der Link wird in deine Zwischenablage kopiert.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowShareConfirm(null)}
                className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
              >
                Abbrechen
              </button>
              <button
                onClick={confirmShare}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Teilen
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Products;
