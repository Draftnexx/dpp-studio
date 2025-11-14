import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../hooks/useProducts';
import { useAuth } from '../hooks/useAuth';

/**
 * CreateProduct Page - Neues Produkt erstellen
 */

const CreateProduct = () => {
  const navigate = useNavigate();
  const { addProduct, error: productError } = useProducts();
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    // Prevent submit if auth not ready
    if (authLoading) {
      setError('Authentifizierung wird noch geladen, bitte kurz warten.');
      return;
    }

    if (!isAuthenticated) {
      setError('Du musst eingeloggt sein, um ein Produkt zu erstellen.');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const newProduct = await addProduct(formData);
      
      if (newProduct) {
        navigate(`/product/${newProduct.id}`, {
          state: { successMessage: 'Produkt erfolgreich erstellt!' }
        });
      } else {
        setError(productError || 'Fehler beim Erstellen des Produkts. Bitte versuche es später.');
      }
    } catch (err) {
      console.error('Fehler beim Erstellen:', err);
      setError(err.message || 'Ein Fehler ist aufgetreten');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Neues Produkt" subtitle="Erstelle ein neues Produkt in deinem Katalog">
      <div className="py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-red-400 font-medium">❌ {error}</p>
          </div>
        )}

        {authLoading && (
          <div className="mb-6 p-4 bg-slate-800/40 border border-slate-700 rounded-lg">Lade Authentifizierung…</div>
        )}

        {!authLoading && !isAuthenticated && (
          <div className="mb-6 p-4 bg-yellow-700/10 border border-yellow-600 rounded-lg">
            <p className="text-yellow-300">Du musst angemeldet sein, um Produkte zu erstellen. <Link to="/login" className="underline">Zum Login</Link></p>
          </div>
        )}

        <ProductForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </Layout>
  );
};

export default CreateProduct;
