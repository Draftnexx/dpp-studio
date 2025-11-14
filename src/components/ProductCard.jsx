import React from 'react';
import { Link } from 'react-router-dom';
import {
  PencilIcon,
  TrashIcon,
  EyeIcon,
  ShareIcon,
} from '@heroicons/react/24/outline';

/**
 * ProductCard Component - Einzelne Produktkarte in der Liste
 */

const ProductCard = ({ product, onEdit, onDelete, onShare }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl overflow-hidden hover:border-cyan-500/50 transition group">
      {/* Product Header */}
      <div className="p-6 bg-gradient-to-r from-slate-800 to-slate-700/50">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition">
              {product.name}
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              SKU: <span className="text-cyan-400">{product.sku || 'N/A'}</span>
            </p>
          </div>
          <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-medium rounded-full border border-cyan-500/30">
            {product.category || 'Allgemein'}
          </span>
        </div>

        {/* Description */}
        {product.description && (
          <p className="text-sm text-slate-400 line-clamp-2">
            {product.description}
          </p>
        )}
      </div>

      {/* Product Details */}
      <div className="px-6 py-4 space-y-3 border-t border-slate-700">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Preis</p>
            <p className="text-lg font-semibold text-white">
              €{product.price ? product.price.toFixed(2) : '0,00'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Lagerbestand</p>
            <p className="text-lg font-semibold text-white">
              {product.stock || 0} Stück
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between">
          <div>
            {product.is_public ? (
              <span className="inline-flex items-center gap-1 text-xs text-green-400">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Öffentlich
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                Privat
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500">
            {new Date(product.created_at).toLocaleDateString('de-DE')}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 bg-slate-900/50 border-t border-slate-700 flex gap-2">
        <Link
          to={`/product/${product.id}`}
          className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 border border-cyan-500/30 rounded-lg text-sm font-medium transition"
        >
          <EyeIcon className="w-4 h-4" />
          Ansehen
        </Link>

        <button
          onClick={() => onEdit(product)}
          className="inline-flex items-center justify-center gap-2 px-3 py-2 bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 border border-blue-500/30 rounded-lg text-sm font-medium transition"
          title="Bearbeiten"
        >
          <PencilIcon className="w-4 h-4" />
        </button>

        <button
          onClick={() => onShare(product)}
          className="inline-flex items-center justify-center gap-2 px-3 py-2 bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 border border-purple-500/30 rounded-lg text-sm font-medium transition"
          title="Teilen"
        >
          <ShareIcon className="w-4 h-4" />
        </button>

        <button
          onClick={() => onDelete(product.id)}
          className="inline-flex items-center justify-center gap-2 px-3 py-2 bg-red-500/20 text-red-400 hover:bg-red-500/30 border border-red-500/30 rounded-lg text-sm font-medium transition"
          title="Löschen"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
