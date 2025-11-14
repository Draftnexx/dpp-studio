import React, { useState } from 'react';
import Navigation from './components/Navigation';

export default function App() {
  const [showProductApp, setShowProductApp] = useState(false);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation />
      <header className="border-b bg-white">
        <div className="mx-auto max-w-3xl p-6">
          <h1 className="text-3xl font-bold">DPP-Studio</h1>
          <p className="text-sm text-slate-500">Willkommen in meinem Projekt 👋</p>
        </div>
      </header>

      <section className="mx-auto max-w-3xl p-6">
        <p className="text-slate-700">
          Hier entsteht meine App. Unten kommt gleich der Button hinzu.
        </p>
      </section>
      <div className="mt-4">
        <button
          onClick={() => setShowProductApp(!showProductApp)}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium shadow-sm hover:bg-slate-50 active:scale-[.99]"
        >
          + Neues Produkt anlegen
        </button>
      </div>

      {showProductApp && <ProductApp />}
    </main>
  );
}

function ProductApp() {
  const [open, setOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.trim()) return;
    setProducts([...products, newProduct]);
    setNewProduct("");
    setOpen(false);
  };

  return (
    <div className="app">
      <button className="toggle" onClick={() => setOpen(!open)}>
        {open ? "Formular schließen" : "Neues Produkt hinzufügen"}
      </button>

      {open && (
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={newProduct}
            onChange={(e) => setNewProduct(e.target.value)}
            placeholder="Produktname"
          />
          <button type="submit">Speichern</button>
        </form>
      )}

      <ul className="list">
        {products.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>

      <style>{`
        .app {
          font-family: system-ui, Arial;
          max-width: 400px;
          margin: 40px auto;
          text-align: center;
        }
        .toggle {
          background: #4f46e5;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 10px 16px;
          cursor: pointer;
          transition: background 0.2s ease;
        }
        .toggle:hover {
          background: #4338ca;
        }
        .form {
          margin-top: 16px;
        }
        .form input {
          padding: 8px;
          width: 70%;
          border: 1px solid #ccc;
          border-radius: 6px;
          margin-right: 6px;
        }
        .form button {
          padding: 8px 12px;
          background: #22c55e;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
        .list {
          list-style: none;
          margin-top: 20px;
          padding: 0;
        }
        .list li {
          background: #f3f4f6;
          margin-bottom: 6px;
          padding: 8px;
          border-radius: 6px;
        }
      `}</style>
    </div>
  );
}
