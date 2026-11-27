import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { AutolocProvider, useAutoloc } from './context/AutolocContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AuthPage } from './pages/AuthPage';
import { CustomerDashboardPage } from './pages/CustomerDashboardPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { VehiclesPage } from './pages/VehiclesPage';

const AppShell: React.FC = () => {
  const { currentPath, toast, dismissToast } = useAutoloc();

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return <HomePage />;
    }
    if (currentPath.startsWith('/vehicules')) {
      return <VehiclesPage />;
    }
    if (currentPath.startsWith('/vehicule/')) {
      const slug = currentPath.replace('/vehicule/', '').split('/')[0];
      return <VehicleDetailPage slug={slug} />;
    }
    if (currentPath.startsWith('/comment-ca-marche')) {
      return <HowItWorksPage />;
    }
    if (currentPath.startsWith('/a-propos')) {
      return <AboutPage />;
    }
    if (currentPath.startsWith('/connexion')) {
      return <AuthPage />;
    }
    if (currentPath.startsWith('/client')) {
      return <CustomerDashboardPage />;
    }
    if (currentPath.startsWith('/admin')) {
      return <AdminDashboardPage />;
    }
    return <HomePage />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F6F8] text-[#202733]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#101C2C] text-white px-4 py-3 rounded-xl shadow-xl border border-white/15 flex items-center gap-3"
        >
          {toast.tone === 'success' && (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          )}
          {toast.tone === 'info' && <Info className="w-4 h-4 text-[#FF7043] shrink-0" />}
          {toast.tone === 'error' && <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />}
          <span className="text-xs sm:text-sm font-medium flex-1">{toast.text}</span>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Fermer la notification"
            className="text-white/70 hover:text-white"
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
    <AutolocProvider>
      <AppShell />
    </AutolocProvider>
  );
}
