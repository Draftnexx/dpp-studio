# 🚀 DPP-Studio - Professionelle Produktverwaltung mit QR-Codes

DPP-Studio ist eine moderne, vollständig funktionsfähige Web-App für die Verwaltung von Produkten mit automatischer QR-Code-Generierung und PDF-Export.

## ✨ Features

- ✅ **Authentifizierung** - Sichere Anmeldung mit Supabase Auth (Email/Password)
- ✅ **Produkt-CRUD** - Erstellen, Lesen, Aktualisieren, Löschen von Produkten
- ✅ **QR-Code-Generator** - Automatische QR-Code-Generierung für jeden Produktpass
- ✅ **PDF-Export** - Produktdetails als PDF mit QR-Code exportieren
- ✅ **Öffentliche Produktpässe** - Shareable, öffentliche Produktseiten
- ✅ **Dashboard** - Übersicht mit Statistiken (Gesamtprodukte, Lagerbestand, Wert)
- ✅ **Suchfunktion** - Schnelle Suche nach Produktnamen und SKU
- ✅ **Kategorisierung** - Produkte nach Kategorien filtern
- ✅ **Responsive Design** - Optimiert für Desktop, Tablet und Mobile
- ✅ **Dark Mode** - Modernes dunkles Theme mit Tailwind CSS
- ✅ **Heroicons** - Professionelle Icons in der UI

## 🛠️ Tech Stack

- **Frontend:** React 18 + React Router 6
- **Styling:** Tailwind CSS + Heroicons
- **Backend/DB:** Supabase (PostgreSQL + Auth)
- **QR Codes:** qrcode.react
- **PDF Export:** jsPDF + html2canvas
- **Package Manager:** npm

## 📋 Requirements

- Node.js 16+ (empfohlen: 18+)
- npm oder yarn
- Supabase Account (kostenlos: https://supabase.com)

## 🚀 Installation & Setup

### 1. Repository klonen/Projekt öffnen

```bash
cd dppstudio
```

### 2. Dependencies installieren

```bash
npm install
```

### 3. Supabase konfigurieren

#### a) Supabase Projekt erstellen
1. Gehe zu https://app.supabase.com
2. Klicke auf "New Project"
3. Wähle einen Namen (z.B. "dpp-studio")
4. Wähle eine Region (z.B. Europe - EU-West-1)
5. Speichere das Passwort für die Datenbank

#### b) Datenbank-Tabelle erstellen
In der Supabase Console öffnest du den SQL-Editor und führst folgende SQL aus:

```sql
-- Tabelle: products
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  sku TEXT NOT NULL UNIQUE,
  description TEXT,
  category TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indizes für bessere Performance
CREATE INDEX products_user_id_idx ON products(user_id);
CREATE INDEX products_sku_idx ON products(sku);
CREATE INDEX products_is_public_idx ON products(is_public);

-- Row Level Security (RLS) aktivieren
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- RLS Policy: Users können nur ihre eigenen Produkte sehen
CREATE POLICY "Users can see their own products"
  ON products FOR SELECT
  USING (auth.uid() = user_id);

-- RLS Policy: Users können nur ihre eigenen Produkte erstellen
CREATE POLICY "Users can insert their own products"
  ON products FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- RLS Policy: Users können nur ihre eigenen Produkte aktualisieren
CREATE POLICY "Users can update their own products"
  ON products FOR UPDATE
  USING (auth.uid() = user_id);

-- RLS Policy: Users können nur ihre eigenen Produkte löschen
CREATE POLICY "Users can delete their own products"
  ON products FOR DELETE
  USING (auth.uid() = user_id);

-- Public Policy: Öffentliche Produkte können von jedem gelesen werden
CREATE POLICY "Public products can be viewed by anyone"
  ON products FOR SELECT
  USING (is_public = TRUE);
```

#### c) Umgebungsvariablen setzen

1. Gehe zu **Project Settings → API** in Supabase
2. Kopiere `Project URL` und `anon public key`
3. Erstelle `.env` im Root-Verzeichnis:

```bash
cp .env.example .env
```

4. Fülle die Werte aus:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 🎯 App starten

### Development Mode

```bash
npm start
```

Die App öffnet sich automatisch auf **http://localhost:3000**

### Production Build

```bash
npm run build
```

Erzeugt einen optimierten Build im `build/`-Verzeichnis.

## 📱 Verwendung

### 1. Registrierung
- Klicke auf "Registrierung"
- Gib Namen, Email und Passwort ein
- Account wird sofort aktiviert

### 2. Anmeldung
- Klicke auf "Login"
- Gib Email und Passwort ein

### 3. Produkt erstellen
- Klicke auf "+ Produkt" in der Navigation
- Fülle das Formular aus (Name, SKU, Preis, Lagerbestand)
- Speichern

### 4. QR-Code & Produktpass
- Öffne ein Produkt aus der Liste
- Der QR-Code wird automatisch generiert
- Klicke "Link kopieren" um den Share-Link zu kopieren

### 5. PDF exportieren
- Öffne ein Produkt
- Klicke "PDF exportieren"
- PDF wird mit QR-Code und Produktdetails heruntergeladen

### 6. Öffentliche Produktpässe
- Mache Produkte öffentlich (Teilen-Button)
- Der öffentliche Link kann geteilt werden
- Besucher können die Produktdetails sehen (ohne Login)

## 🗂️ Projektstruktur

```
src/
├── components/           # Wiederverwendbare UI-Komponenten
│   ├── Navigation.jsx   # Hauptnavigation
│   ├── Layout.jsx       # Gemeinsames Layout
│   ├── LoginForm.jsx    # Login-Formular
│   ├── SignupForm.jsx   # Registrierungs-Formular
│   ├── ProductForm.jsx  # Produkt-Formular
│   ├── ProductCard.jsx  # Einzelne Produktkarte
│   └── ProductList.jsx  # Liste mit Filterung
│
├── pages/               # Seitenkombonenten
│   ├── Login.jsx        # Login-Seite
│   ├── Signup.jsx       # Registrierungs-Seite
│   ├── Dashboard.jsx    # Übersicht (statistiken)
│   ├── Products.jsx     # Produktlisten-Seite
│   ├── CreateProduct.jsx # Produkt erstellen
│   ├── ProductDetail.jsx # Produktdetails
│   └── PublicProductPass.jsx # Öffentliche Produktseite
│
├── services/            # API-Integrationen
│   ├── supabaseClient.js # Supabase-Client
│   └── productService.js # Produkt-CRUD-Operationen
│
├── context/             # React Context
│   └── AuthContext.jsx  # Auth-Provider & State
│
├── hooks/               # Custom React Hooks
│   ├── useAuth.js       # Auth-Hook
│   └── useProducts.js   # Produkt-Management-Hook
│
├── utils/               # Utilities
│   ├── qrCodeGenerator.js # QR-Code-Tools
│   └── pdfExport.js     # PDF-Export-Tools
│
├── App.jsx              # Main App mit Router
├── index.js             # Entry Point
└── index.css            # Global CSS + Tailwind
```

## 🔐 Authentifizierung

Die App nutzt Supabase Auth mit folgenden Flows:

1. **Signup:** Email → Passwort → Account erstellt
2. **Login:** Email + Passwort → Session-Token
3. **Protected Routes:** Nur authentifizierte User können auf /products, /dashboard zugreifen
4. **Public Routes:** /login, /signup, /product-pass/:id sind öffentlich

## 🗄️ Datenbank Schema

### Products Table

| Spalte | Typ | Beschreibung |
|--------|-----|-------------|
| id | UUID | Primärschlüssel |
| user_id | UUID | Besitzer (FK zu auth.users) |
| name | TEXT | Produktname |
| sku | TEXT | Eindeutige SKU |
| description | TEXT | Produktbeschreibung |
| category | TEXT | Kategorie |
| price | DECIMAL | Preis in EUR |
| stock | INTEGER | Lagerbestand |
| is_public | BOOLEAN | Öffentlich sichtbar? |
| created_at | TIMESTAMPTZ | Erstellungsdatum |
| updated_at | TIMESTAMPTZ | Aktualisierungsdatum |

## 🚀 Deployment

### Vercel (empfohlen)

1. Pushe dein Projekt auf GitHub
2. Gehe zu https://vercel.com
3. Klicke "New Project" → wähle GitHub Repo
4. Konfiguriere Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Klicke "Deploy"

**Vite Konfiguration:**
```
Framework: Vite
Build Command: npm run build
Output Directory: dist
```

### Netlify

1. Pushe auf GitHub
2. Gehe zu https://netlify.com
3. Klicke "New site from Git"
4. Wähle dein Repo
5. Build Command: `npm run build`
6. Publish Directory: `dist`
7. Setze Environment Variables

## 📚 Weitere Ressourcen

- [Supabase Docs](https://supabase.com/docs)
- [React Router Docs](https://reactrouter.com)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Heroicons](https://heroicons.com)

## 📄 Lizenz

MIT - Frei verwendbar

---

**Version:** 1.0.0  
**Built with ❤️ using React, Tailwind CSS & Supabase**

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
