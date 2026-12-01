import { useEffect, useRef } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence } from 'motion/react';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProductFullscreenOverlay } from './components/ProductFullscreenOverlay';
import { ProductModalProvider, type MorphOrigin } from './context/ProductModalContext';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

interface LocationState {
  backgroundLocation?: ReturnType<typeof useLocation>;
  morphOrigin?: MorphOrigin;
}

function AppShell() {
  const location = useLocation();
  const state = location.state as LocationState | null;
  const backgroundLocation = state?.backgroundLocation;
  const isProductDetailRoute = location.pathname.startsWith('/products/');
  const lastPagePathRef = useRef<string>(location.pathname);

  // Scroll to top when switching between top-level pages, preserving scroll when opening/closing a product modal
  useEffect(() => {
    if (isProductDetailRoute) {
      lastPagePathRef.current = location.pathname;
      return;
    }

    const prevWasModal = lastPagePathRef.current.startsWith('/products/');
    const sameRoute = lastPagePathRef.current === location.pathname;

    if (!prevWasModal && !sameRoute) {
      window.scrollTo(0, 0);
    }
    lastPagePathRef.current = location.pathname;
  }, [isProductDetailRoute, location.pathname]);

  const resolvedLocation =
    backgroundLocation ??
    (isProductDetailRoute
      ? { ...location, pathname: '/products', search: '' }
      : location);

  return (
    <div className="min-h-screen flex flex-col bg-[#E3D5C0] text-[#241B15]">
      <Navbar />

      <main className="flex-1">
        <Routes location={resolvedLocation}>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />

      <AnimatePresence>
        {isProductDetailRoute && (
          <Routes location={location} key="product-overlay-route">
            <Route
              path="/products/:slug"
              element={<ProductFullscreenOverlay />}
            />
          </Routes>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ProductModalProvider>
        <AppShell />
      </ProductModalProvider>
    </BrowserRouter>
  );
}
