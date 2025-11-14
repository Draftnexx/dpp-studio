import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';
import Layout from '../components/Layout';
import { Link } from 'react-router-dom';
import {
  SparklesIcon,
  ChartBarIcon,
  ShoppingCartIcon,
  CurrencyEuroIcon,
} from '@heroicons/react/24/outline';

/**
 * Dashboard Page - Übersicht für authentifizierte Benutzer
 */

const Dashboard = () => {
  const { user } = useAuth();
  const { products } = useProducts();

  // ✅ Statistiken berechnen
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock || 0), 0);
  const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0);
  const publicProducts = products.filter((p) => p.is_public).length;

  // ✅ Kürzliche Produkte (letzte 5)
  const recentProducts = products.slice(0, 5);

  return (
    <Layout title="Dashboard" subtitle={`Willkommen, ${user?.user_metadata?.full_name || user?.email}!`}>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Products */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Gesamtprodukte</p>
              <p className="text-3xl font-bold text-white mt-2">{totalProducts}</p>
            </div>
            <ShoppingCartIcon className="w-12 h-12 text-cyan-400/20" />
          </div>
        </div>

        {/* Total Stock */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Gesamtlagerbestand</p>
              <p className="text-3xl font-bold text-white mt-2">{totalStock}</p>
            </div>
            <ChartBarIcon className="w-12 h-12 text-blue-400/20" />
          </div>
        </div>

        {/* Total Value */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Gesamtwert</p>
              <p className="text-3xl font-bold text-white mt-2">
                €{totalValue.toFixed(2)}
              </p>
            </div>
            <CurrencyEuroIcon className="w-12 h-12 text-green-400/20" />
          </div>
        </div>

        {/* Public Products */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm">Öffentliche Produkte</p>
              <p className="text-3xl font-bold text-white mt-2">{publicProducts}</p>
            </div>
            <SparklesIcon className="w-12 h-12 text-purple-400/20" />
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">Kürzlich erstellt</h2>
          <Link
            to="/products"
            className="text-cyan-400 hover:text-cyan-300 text-sm font-medium"
          >
            Alle ansehen →
          </Link>
        </div>

        {recentProducts.length > 0 ? (
          <div className="space-y-3">
            {recentProducts.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="flex items-center justify-between p-4 bg-slate-700/30 hover:bg-slate-700/50 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition"
              >
                <div>
                  <p className="font-medium text-white">{product.name}</p>
                  <p className="text-sm text-slate-400">
                    SKU: {product.sku} • €{product.price.toFixed(2)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-300">
                    {product.stock} auf Lager
                  </p>
                  {product.is_public && (
                    <span className="text-xs text-green-400">Öffentlich</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-slate-400 mb-4">Keine Produkte erstellt</p>
            <Link
              to="/create"
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition"
            >
              + Erstes Produkt erstellen
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Dashboard;
