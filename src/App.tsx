import React from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { CartProvider } from './context/CartContext';
import { Preloader } from './components/Preloader';
import { CursorFollower } from './components/CursorFollower';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { SpicesPage } from './pages/SpicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const AppShell: React.FC = () => {
  const { route, isTransitioning } = useRouter();

  return (
    <div className="min-h-screen flex flex-col bg-[#F5E3CD] text-[#1B1B1B] selection:bg-[#F91814] selection:text-[#F5E3CD]">
      <Preloader isRouteTransition={isTransitioning} />
      <CursorFollower />
      <Navbar />

      <div className="flex-1">
        {route === '/' && <HomePage />}
        {route === '/menu' && <MenuPage />}
        {route === '/spices' && <SpicesPage />}
        {route === '/about' && <AboutPage />}
        {route === '/contact' && <ContactPage />}
      </div>

      <Footer />
      <CartDrawer />
    </div>
  );
};

export function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </RouterProvider>
  );
}

export default App;
