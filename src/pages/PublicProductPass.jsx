import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/productService';
import { generateProductPassQR } from '../utils/qrCodeGenerator';
import {
  ShareIcon,
  CheckIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';

/**
 * PublicProductPass Page - Öffentliche, shareable Produktpass-Seite
 * Zugänglich ohne Login, kann geteilt werden
 */

const PublicProductPass = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qrCode, setQrCode] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(productId, true);

        if (data) {
          // Check if product is public
          if (!data.is_public) {
            setError('Dieses Produkt ist nicht öffentlich');
            return;
          }

          setProduct(data);

          // Generiere QR-Code
          const qr = await generateProductPassQR(productId);
          setQrCode(qr);
        } else {
          setError('Produkt nicht gefunden');
        }
      } catch (err) {
        setError('Fehler beim Laden des Produkts: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const handleShare = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} - DPP-Studio Produktpass`,
          text: `Schau dir diesen Produktpass an: ${product.name}`,
          url,
        });
      } catch (err) {
        console.log('Share abgebrochen');
      }
    } else {
      // Fallback: In Zwischenablage kopieren
      navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-slate-700 border-t-cyan-500 rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-400">Produktpass wird geladen...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <XMarkIcon className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white mb-2">Fehler</h1>
          <p className="text-slate-400 mb-6">{error}</p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition"
          >
            Zur Startseite
          </a>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
            Produktpass
          </h1>
          <p className="text-slate-400">DPP-Studio</p>
        </div>

        {/* Main Card */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl overflow-hidden">
          {/* Product Header */}
          <div className="p-8 md:p-12 bg-gradient-to-r from-slate-800 to-slate-700/50 border-b border-slate-700">
            <div className="mb-4">
              {product.category && (
                <span className="inline-flex px-3 py-1 bg-cyan-500/20 text-cyan-400 text-sm font-medium rounded-full border border-cyan-500/30 mb-4">
                  {product.category}
                </span>
              )}
            </div>

            <h2 className="text-4xl font-bold text-white mb-2">
              {product.name}
            </h2>

            <p className="text-slate-400 text-lg">
              SKU: <span className="text-cyan-400 font-mono">{product.sku}</span>
            </p>
          </div>

          {/* Content */}
          <div className="p-8 md:p-12">
            {/* Description */}
            {product.description && (
              <div className="mb-12">
                <h3 className="text-lg font-semibold text-white mb-4">
                  Beschreibung
                </h3>
                <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {product.description}
                </p>
              </div>
            )}

            {/* Specifications */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 pb-12 border-b border-slate-700">
              {/* Price */}
              <div className="text-center md:text-left">
                <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">
                  💶 Preis
                </p>
                <p className="text-3xl md:text-4xl font-bold text-cyan-400">
                  €{product.price.toFixed(2)}
                </p>
              </div>

              {/* Stock */}
              <div className="text-center md:text-left">
                <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">
                  📦 Lagerbestand
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <p className="text-3xl md:text-4xl font-bold text-white">
                    {product.stock}
                  </p>
                  <span className="text-slate-400">Stück</span>
                </div>
              </div>

              {/* Status */}
              <div className="text-center md:text-left">
                <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">
                  ✓ Status
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <CheckIcon className="w-6 h-6 text-green-400" />
                  <span className="text-xl font-semibold text-green-400">
                    Verfügbar
                  </span>
                </div>
              </div>
            </div>

            {/* QR Code */}
            {qrCode && (
              <div className="text-center mb-12 pb-12 border-b border-slate-700">
                <h3 className="text-lg font-semibold text-white mb-6">
                  🔗 QR-Code für diesen Produktpass
                </h3>
                <div className="bg-white p-8 rounded-xl inline-block">
                  <img src={qrCode} alt="QR-Code" className="w-48 h-48" />
                </div>
              </div>
            )}

            {/* Share Button */}
            <div className="text-center">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium rounded-lg transition transform hover:scale-105"
              >
                <ShareIcon className="w-5 h-5" />
                {copied ? 'Link kopiert!' : 'Produktpass teilen'}
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="px-8 md:px-12 py-6 bg-slate-900/50 border-t border-slate-700 text-center text-sm text-slate-500">
            <p>
              Erstellt:{' '}
              {new Date(product.created_at).toLocaleDateString('de-DE', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <p className="mt-2">
              Powered by{' '}
              <span className="text-cyan-400 font-semibold">DPP-Studio</span>
            </p>
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-slate-800/30 border border-slate-700 rounded-lg p-6 text-center">
          <p className="text-slate-400 text-sm">
            Dies ist ein öffentlicher Produktpass. Weitere Informationen erhältst du vom Verkäufer.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PublicProductPass;
