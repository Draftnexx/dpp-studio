import { supabase } from './supabaseClient';

/**
 * ProductService - CRUD-Operationen für Produkte in Supabase
 */

// ✅ Alle Produkte des aktuellen Benutzers abrufen
export const getProducts = async (userId) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Fehler beim Abrufen von Produkten:', error);
    const SUPABASE_REST_URL = process.env.REACT_APP_SUPABASE_URL;
    const SUPABASE_ANON_KEY = process.env.REACT_APP_SUPABASE_ANON_KEY;
    return null;
  }
  return data;
};

// ✅ Einzelnes Produkt abrufen (mit öffentlichem Produktpass)
export const getProductById = async (productId, isPublic = false) => {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', productId)
    .single();

  if (error) {
    console.error('Fehler beim Abrufen des Produkts:', error);
    return null;
  }
  return data;
};

// ✅ Neues Produkt erstellen
export const createProduct = async (product) => {
  try {
    console.log('Versuche Produkt zu erstellen mit Daten:', product);
    try {
      const session = await supabase.auth.getSession();
      console.log('Supabase session before insert:', session);
      const userInfo = await supabase.auth.getUser();
      console.log('Supabase auth.getUser():', userInfo);
    } catch (sErr) {
      console.warn('Fehler beim Lesen der Supabase-Session:', sErr);
    }
    
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select()
      .single();

    if (error) {
      console.error('🔴 SUPABASE FEHLER beim Erstellen:', {
        message: error.message,
        code: error.code,
        details: error.details,
        hint: error.hint,
      });
      throw new Error(`${error.message}${error.details ? ': ' + error.details : ''}`);
    }
    
    console.log('✅ Produkt erfolgreich erstellt:', data);
    return data;
  } catch (err) {
    console.error('❌ Fehler beim Erstellen des Produkts:', err.message);
    throw err;
  }
};

// ✅ Produkt aktualisieren
export const updateProduct = async (productId, updates) => {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', productId)
    .select()
    .single();

  if (error) {
    console.error('Fehler beim Aktualisieren des Produkts:', error);
    return null;
  }
  return data;
};

// ✅ Produkt löschen
export const deleteProduct = async (productId) => {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', productId);

  if (error) {
    console.error('Fehler beim Löschen des Produkts:', error);
    return false;
  }
  return true;
};

// ✅ Öffentliche Produkt-URL generieren (shareable link)
export const generatePublicProductUrl = (productId) => {
  return `${window.location.origin}/product-pass/${productId}`;
};

// ✅ Produkt als öffentlich markieren
export const makeProductPublic = async (productId) => {
  const { data, error } = await supabase
    .from('products')
    .update({ is_public: true })
    .eq('id', productId)
    .select()
    .single();

  if (error) {
    console.error('Fehler beim Veröffentlichen des Produkts:', error);
    return null;
  }
  return data;
};
