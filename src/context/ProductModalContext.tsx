import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export interface MorphOrigin {
  x: number;
  y: number;
  radius: number;
}

interface ProductModalContextValue {
  morphOrigin: MorphOrigin | null;
  openProduct: (slug: string, sourceElement?: HTMLElement | null) => void;
  closeProduct: () => void;
}

const ProductModalContext = createContext<ProductModalContextValue | null>(null);

export function ProductModalProvider({ children }: { children: ReactNode }) {
  const [morphOrigin, setMorphOrigin] = useState<MorphOrigin | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const openProduct = useCallback(
    (slug: string, sourceElement?: HTMLElement | null) => {
      let origin: MorphOrigin = {
        x: typeof window !== 'undefined' ? window.innerWidth / 2 : 640,
        y: typeof window !== 'undefined' ? window.innerHeight / 2 : 360,
        radius: 0,
      };

      if (sourceElement) {
        const rect = sourceElement.getBoundingClientRect();
        origin = {
          x: Math.round(rect.left + rect.width / 2),
          y: Math.round(rect.top + rect.height / 2),
          radius: Math.round(rect.width / 2),
        };
      }

      setMorphOrigin(origin);

      // Preserve the current background location if we're not already inside a product modal
      const state = location.state as { backgroundLocation?: typeof location } | null;
      const backgroundLocation = state?.backgroundLocation ?? location;

      navigate(`/products/${slug}`, {
        state: {
          backgroundLocation,
          morphOrigin: origin,
        },
      });
    },
    [location, navigate]
  );

  const closeProduct = useCallback(() => {
    const state = location.state as { backgroundLocation?: typeof location } | null;
    if (state?.backgroundLocation) {
      navigate(-1);
    } else {
      navigate('/products', { replace: true });
    }
  }, [location.state, navigate]);

  return (
    <ProductModalContext.Provider value={{ morphOrigin, openProduct, closeProduct }}>
      {children}
    </ProductModalContext.Provider>
  );
}

export function useProductModal() {
  const ctx = useContext(ProductModalContext);
  if (!ctx) {
    throw new Error('useProductModal must be used inside ProductModalProvider');
  }
  return ctx;
}
