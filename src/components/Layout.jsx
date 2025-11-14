import React from 'react';
import Navigation from './Navigation.jsx';

/**
 * Layout Component - Gemeinsamer Container für alle Seiten
 * Enthält: Header, Navigation, Content-Container, Footer
 */

const Layout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <Navigation />

      {/* Header mit Titel (optional) */}
      {title && (
        <header className="border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-4xl font-bold text-white">{title}</h1>
            {subtitle && (
              <p className="mt-2 text-slate-300">{subtitle}</p>
            )}
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Branding */}
            <div>
              <h3 className="text-lg font-semibold text-white">DPP-Studio</h3>
              <p className="mt-2 text-sm text-slate-400">
                Professionelle Produktverwaltung mit QR-Codes und Produktpässen.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase">Navigation</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li>
                  <a href="/" className="hover:text-cyan-400 transition">
                    Dashboard
                  </a>
                </li>
                <li>
                  <a href="/products" className="hover:text-cyan-400 transition">
                    Produkte
                  </a>
                </li>
                <li>
                  <a href="/create" className="hover:text-cyan-400 transition">
                    Produkt erstellen
                  </a>
                </li>
              </ul>
            </div>

            {/* Info */}
            <div>
              <h4 className="text-sm font-semibold text-white uppercase">Info</h4>
              <p className="mt-4 text-xs text-slate-500">
                © {new Date().getFullYear()} DPP-Studio. Alle Rechte vorbehalten.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
