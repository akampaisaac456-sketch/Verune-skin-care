import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { TrackOrderModal } from './components/TrackOrderModal';
import { AiConsultantModal } from './components/AiConsultantModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Toast } from './components/Toast';

const AppContent: React.FC = () => {
  const { currentPage } = useShop();

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbfa] text-neutral-800 font-sans selection:bg-[#344e41] selection:text-[#fefae0]">
      <Navbar />
      
      <main className="flex-grow">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'admin' && <AdminDashboard />}
      </main>

      <Footer />

      {/* Modals & Floating Helpers */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <AuthModal />
      <TrackOrderModal />
      <AiConsultantModal />
      <WhatsAppFloat />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
}
