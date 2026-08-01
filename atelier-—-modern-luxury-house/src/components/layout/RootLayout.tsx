import React from 'react';
import { ThemeProvider } from '../../context/ThemeContext';
import { RouterProvider } from '../../context/RouterContext';
import { ShopProvider } from '../../context/ShopContext';
import { AnnouncementBar } from './AnnouncementBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export interface RootLayoutProps {
  children: React.ReactNode;
}

export const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <ThemeProvider>
      <RouterProvider>
        <ShopProvider>
          <div className="min-h-screen flex flex-col bg-[#FAF8F5] dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 font-sans selection:bg-[#C5A059]/30 transition-colors duration-200">
            {/* Top Bar & Navbar */}
            <AnnouncementBar />
            <Navbar />

            {/* Main Application Shell */}
            <main className="flex-1 flex flex-col">{children}</main>

            {/* Global Footer */}
            <Footer />
          </div>
        </ShopProvider>
      </RouterProvider>
    </ThemeProvider>
  );
};
