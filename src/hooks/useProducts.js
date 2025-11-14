import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../services/productService';

/**
 * useProducts Hook - Verwaltet Produktlisten und CRUD-Operationen
 */

export const useProducts = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ✅ Lade Produkte des aktuellen Benutzers
  const fetchProducts = async () => {
    if (!user) return;

    try {
      setLoading(true);
      setError(null);
      const data = await getProducts(user.id);

      if (data) {
        setProducts(data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Laden beim Mount und wenn user sich ändert
  useEffect(() => {
    if (user) {
      fetchProducts();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // ✅ Neues Produkt hinzufügen
  const addProduct = async (productData) => {
    if (!user) {
      setError('Nicht authentifiziert');
      return null;
    }

    try {
      setError(null);
      const newProduct = {
        ...productData,
        user_id: user.id,
      };

      const created = await createProduct(newProduct);

      if (created) {
        setProducts([created, ...products]);
        return created;
      }

      return null;
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // ✅ Produkt aktualisieren
  const editProduct = async (productId, updates) => {
    try {
      setError(null);
      const updated = await updateProduct(productId, updates);

      if (updated) {
        setProducts(
          products.map((p) => (p.id === productId ? updated : p))
        );
        return updated;
      }

      return null;
    } catch (err) {
      setError(err.message);
      return null;
    }
  };

  // ✅ Produkt löschen
  const removeProduct = async (productId) => {
    try {
      setError(null);
      const success = await deleteProduct(productId);

      if (success) {
        setProducts(products.filter((p) => p.id !== productId));
        return true;
      }

      return false;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    addProduct,
    editProduct,
    removeProduct,
  };
};

export default useProducts;
