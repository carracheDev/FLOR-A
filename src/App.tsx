import React from 'react';
import { CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import { CartDrawer } from './components/cart/CartDrawer';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { SearchModal } from './components/search/SearchModal';
import { StoreProvider, useStore } from './context/StoreContext';
import { AboutPage } from './pages/AboutPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CustomBouquetPage } from './pages/CustomBouquetPage';
import { HomePage } from './pages/HomePage';
import { OccasionsPage } from './pages/OccasionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

const AppShell: React.FC = () => {
  const { currentPath, toast, dismissToast } = useStore();

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage />;
    }
    if (currentPath.startsWith('/bouquets')) {
      return <CatalogPage />;
    }
    if (currentPath.startsWith('/occasions')) {
      return <OccasionsPage />;
    }
    if (currentPath.startsWith('/produit/')) {
      const slug = currentPath.replace('/produit/', '').split('/')[0];
      return <ProductDetailPage slug={slug} />;
    }
    if (currentPath.startsWith('/personnalisation')) {
      return <CustomBouquetPage />;
    }
    if (currentPath.startsWith('/panier')) {
      return <CartPage />;
    }
    if (currentPath.startsWith('/commande')) {
      return <CheckoutPage />;
    }
    if (currentPath.startsWith('/a-propos')) {
      return <AboutPage />;
    }
    if (currentPath.startsWith('/compte')) {
      return <AccountPage />;
    }
    if (currentPath.startsWith('/admin')) {
      return <AdminPage />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F1] text-[#34483D]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      <CartDrawer />
      <SearchModal />

      {/* Accessible Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#34483D] text-white px-4 py-3 rounded-md shadow-xl border border-white/15 flex items-center gap-3"
        >
          {toast.tone === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-[#A8B99A] shrink-0" />
          )}
          {toast.tone === 'info' && (
            <Info className="w-4 h-4 text-[#A8B99A] shrink-0" />
          )}
          {toast.tone === 'error' && (
            <AlertCircle className="w-4 h-4 text-[#C83E68] shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Fermer la notification"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
