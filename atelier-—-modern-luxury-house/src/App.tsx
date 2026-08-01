import React from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { ThemeProvider } from './context/ThemeContext';
import { RouterProvider } from './context/RouterContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/home/HeroSection';
import { CategoryShowcase } from './components/home/CategoryShowcase';
import { TrendingProducts } from './components/home/TrendingProducts';
import { EditorialCampaign } from './components/home/EditorialCampaign';
import { BrandStory } from './components/home/BrandStory';
import { WhyShopWithUs } from './components/home/WhyShopWithUs';
import { Testimonials } from './components/home/Testimonials';
import { InstagramGallery } from './components/home/InstagramGallery';
import { NewsletterSection } from './components/home/NewsletterSection';
import { ShopPage } from './components/shop/ShopPage';
import { ProductDetailPage } from './components/product/ProductDetailPage';
import { CartPage } from './components/cart/CartPage';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { WishlistPage } from './components/wishlist/WishlistPage';
import { SupportPage } from './components/support/SupportPage';
import { AIScanView } from './components/support/AIScanView';
import { AuthPage } from './components/auth/AuthPage';
import { AuthModal } from './components/auth/AuthModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { QuickViewModal } from './components/common/QuickViewModal';
import { Toast } from './components/common/Toast';
import { LiveWaveBackground } from './components/common/LiveWaveBackground';
import { SearchOverlay } from './components/layout/SearchOverlay';

const MainContent: React.FC = () => {
  const { activeView } = useShop();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans selection:bg-[#C5A059]/30 transition-colors duration-200 relative">
      {/* Global Live Breathing Wave Background */}
      <LiveWaveBackground activeView={activeView} />

      {/* Top Bar & Navigation */}
      <div className="relative z-50">
        <AnnouncementBar />
        <Navbar />
      </div>

      {/* Main Dynamic View Content */}
      <main className="flex-1 relative z-10">
        {activeView === 'landing' && (
          <>
            <HeroSection />
            <CategoryShowcase />
            <TrendingProducts />
            <EditorialCampaign />
            <BrandStory />
            <WhyShopWithUs />
            <Testimonials />
            <InstagramGallery />
            <NewsletterSection />
          </>
        )}

        {activeView === 'shop' && <ShopPage />}
        {activeView === 'product-detail' && <ProductDetailPage />}
        {activeView === 'cart' && <CartPage />}
        {activeView === 'checkout' && <CheckoutPage />}
        {activeView === 'dashboard' && <UserDashboard />}
        {activeView === 'wishlist' && <WishlistPage />}
        {activeView === 'support' && <SupportPage />}
        {activeView === 'ai-scan' && <AIScanView />}
        {activeView === 'auth' && <AuthPage />}
        {activeView === 'admin' && <AdminDashboard />}
      </main>

      {/* Overlays & Modals */}
      <CartDrawer />
      <AuthModal />
      <QuickViewModal />
      <SearchOverlay />
      <Toast />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider>
        <ShopProvider>
          <MainContent />
        </ShopProvider>
      </RouterProvider>
    </ThemeProvider>
  );
}
