import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import ProductForm from '../components/ProductForm';
import { getProductById } from '../services/productService';
import { useProducts } from '../hooks/useProducts';
import { generateProductPassQR } from '../utils/qrCodeGenerator';
import { exportProductToPDF } from '../utils/pdfExport';
import {
  ArrowLeftIcon,
  DocumentArrowDownIcon,
  ShareIcon,
  QrCodeIcon,
  PencilIcon,
} from '@heroicons/react/24/outline';

/**
 * ProductDetail Page - Produktdetails mit QR-Code, PDF-Export, Bearbeitung
 */

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { editProduct } = useProducts();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(location.state?.editMode || false);
  const [qrCode, setQrCode] = useState(null);
  const [exporting, setExporting] = useState(false);

  // ✅ Lade Produkt
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        if (data) {
          setProduct(data);
          
          // Generiere QR-Code
          const qr = await generateProductPassQR(id);
          setQrCode(qr);
        } else {
          navigate('/products');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, navigate]);

  // ✅ Produktupdate
  const handleUpdate = async (formData) => {
    const updated = await editProduct(id, formData);
    
    if (updated) {
      setProduct(updated);
      setEditMode(false);
    }
  };

  // ✅ PDF exportieren
  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await exportProductToPDF(product, qrCode);
    } finally {
      setExporting(false);
    }
  };

  // ✅ Link kopieren
  const handleCopyShareLink = () => {
    const url = `${window.location.origin}/product-pass/${product.id}`;
    navigator.clipboard.writeText(url);
    alert('Link kopiert!');
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4" />
            <p className="text-slate-400">Produkt wird geladen...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="text-center py-12">
          <p className="text-slate-400 mb-4">Produkt nicht gefunden</p>
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition"
          >
            <ArrowLeftIcon className="w-4 h-4" />
            Zurück zu Produkten
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Header mit Zurück-Button */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
        >
          <ArrowLeftIcon className="w-5 h-5" />
          Zurück zu Produkten
        </button>

        <div className="flex gap-3">
          {!editMode && (
            <>
              <button
                onClick={() => setEditMode(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
              >
                <PencilIcon className="w-4 h-4" />
                Bearbeiten
              </button>

              <button
                onClick={handleExportPDF}
                disabled={exporting}
                className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:opacity-50 text-white rounded-lg transition"
              >
                <DocumentArrowDownIcon className="w-4 h-4" />
                {exporting ? 'Exportiert...' : 'PDF exportieren'}
              </button>
            </>
          )}
        </div>
      </div>

      {editMode ? (
        // ✅ Edit Mode
        <ProductForm initialProduct={product} onSubmit={handleUpdate} />
      ) : (
        // ✅ View Mode
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Details */}
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
              {/* Title */}
              <div className="mb-6">
                <h1 className="text-4xl font-bold text-white mb-2">
                  {product.name}
                </h1>
                <p className="text-slate-400">SKU: {product.sku}</p>
              </div>

              {/* Category & Status */}
              <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-700">
                {product.category && (
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded-full border border-cyan-500/30">
                    {product.category}
                  </span>
                )}
                {product.is_public ? (
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-medium rounded-full border border-green-500/30">
                    ✓ Öffentlich
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-slate-600/50 text-slate-300 text-sm font-medium rounded-full">
                    Privat
                  </span>
                )}
              </div>

              {/* Description */}
              {product.description && (
                <div className="mb-8">
                  <h2 className="text-lg font-semibold text-white mb-3">
                    Beschreibung
                  </h2>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {product.description}
                  </p>
                </div>
              )}

              {/* Specifications */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-t border-slate-700">
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wider mb-1">
                    Preis
                  </p>
                  <p className="text-3xl font-bold text-cyan-400">
                    €{product.price.toFixed(2)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wider mb-1">
                    Lagerbestand
                  </p>
                  <p className="text-3xl font-bold text-white">
                    {product.stock} Stück
                  </p>
                </div>

                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wider mb-1">
                    Wert
                  </p>
                  <p className="text-3xl font-bold text-green-400">
                    €{(product.price * product.stock).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Meta */}
              <div className="text-xs text-slate-500 pt-8 border-t border-slate-700">
                <p>
                  Erstellt:{' '}
                  {new Date(product.created_at).toLocaleDateString('de-DE', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* QR-Code & Share */}
          <div className="space-y-6">
            {/* QR-Code Box */}
            {qrCode && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-8">
                <div className="flex items-center gap-2 mb-4">
                  <QrCodeIcon className="w-5 h-5 text-cyan-400" />
                  <h3 className="text-lg font-bold text-white">Produktpass</h3>
                </div>

                <div className="bg-white p-4 rounded-lg mb-4 flex justify-center">
                  <img src={qrCode} alt="QR-Code" className="w-40 h-40" />
                </div>

                <p className="text-sm text-slate-400 mb-4 text-center">
                  QR-Code für öffentlichen Produktpass
                </p>

                <button
                  onClick={handleCopyShareLink}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition"
                >
                  <ShareIcon className="w-4 h-4" />
                  Link kopieren
                </button>
              </div>
            )}

            {/* Info Box */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
              <h4 className="font-semibold text-white mb-3">💡 Hinweis</h4>
              <p className="text-sm text-slate-400">
                Öffentliche Produkte können über ihren QR-Code oder ihre URL geteilt werden.
                Besucher können dann den interaktiven Produktpass sehen.
              </p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ProductDetail;
