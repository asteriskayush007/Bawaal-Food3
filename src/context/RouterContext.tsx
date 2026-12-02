import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import Lenis from 'lenis';
import type { MenuCategory } from '../data/menu';

export type AppRoute = '/' | '/menu' | '/spices' | '/about' | '/contact';

interface RouterContextValue {
  route: AppRoute;
  menuFilter: MenuCategory | 'all';
  setMenuFilter: (cat: MenuCategory | 'all') => void;
  navigate: (to: AppRoute, options?: { hash?: string; category?: MenuCategory | 'all' }) => void;
  isTransitioning: boolean;
  lenis: Lenis | null;
}

const RouterContext = createContext<RouterContextValue | null>(null);

const TITLE_PREFIXES: Record<AppRoute, string> = {
  '/': 'BAWAAL FOOD',
  '/menu': 'Menu',
  '/spices': 'Spices',
  '/about': 'Story',
  '/contact': 'Contact',
};

const TITLE_STATES = ['Sizzling', 'Steaming', 'Rolling', 'Enjoy'];

function parseRoute(pathname: string): AppRoute {
  if (pathname === '/menu' || pathname === '/spices' || pathname === '/about' || pathname === '/contact') {
    return pathname;
  }
  return '/';
}

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseRoute(window.location.pathname));
  const [menuFilter, setMenuFilter] = useState<MenuCategory | 'all'>(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat === 'rolls' || cat === 'momos' || cat === 'chinese' || cat === 'rice-noodles') {
      return cat;
    }
    return 'all';
  });
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, []);

  useEffect(() => {
    let idx = 0;
    const updateTitle = () => {
      const prefix = TITLE_PREFIXES[route];
      document.title = `${prefix} | ${TITLE_STATES[idx]}`;
      idx = (idx + 1) % TITLE_STATES.length;
    };
    updateTitle();
    const timer = window.setInterval(updateTitle, 2400);
    return () => window.clearInterval(timer);
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: AppRoute, options?: { hash?: string; category?: MenuCategory | 'all' }) => {
      if (options?.category) {
        setMenuFilter(options.category);
      } else if (to === '/menu' && route !== '/menu') {
        setMenuFilter('all');
      }

      if (to === route && options?.hash) {
        const el = document.getElementById(options.hash);
        if (el) {
          if (lenisInstance) {
            lenisInstance.scrollTo(el, { offset: -40 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
        return;
      }

      if (to === route && !options?.hash) {
        if (lenisInstance) {
          lenisInstance.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      // 0.5s total page wave transition: 250ms wave-in, route swap, 250ms wave-out
      setIsTransitioning(true);
      const url = options?.category && options.category !== 'all' ? `${to}?category=${options.category}` : to;
      window.history.pushState({}, '', url);

      window.setTimeout(() => {
        setRoute(to);
        if (lenisInstance) {
          lenisInstance.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo(0, 0);
        }

        if (options?.hash) {
          window.setTimeout(() => {
            const el = document.getElementById(options.hash!);
            if (el) {
              if (lenisInstance) {
                lenisInstance.scrollTo(el, { offset: -40 });
              } else {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }
          }, 120);
        }

        window.setTimeout(() => {
          setIsTransitioning(false);
        }, 250);
      }, 250);
    },
    [route, lenisInstance]
  );

  return (
    <RouterContext.Provider
      value={{
        route,
        menuFilter,
        setMenuFilter,
        navigate,
        isTransitioning,
        lenis: lenisInstance,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used within RouterProvider');
  }
  return ctx;
};
