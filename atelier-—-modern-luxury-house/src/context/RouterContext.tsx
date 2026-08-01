import React, { createContext, useContext, useEffect, useState } from 'react';
import { ActiveView } from '../types';

export interface RouteState {
  path: string;
  view: ActiveView;
  params: Record<string, string>;
  query: Record<string, string>;
}

interface RouterContextType {
  routeState: RouteState;
  navigate: (view: ActiveView, params?: Record<string, string>, query?: Record<string, string>) => void;
  goBack: () => void;
  currentPath: string;
}

const VIEW_TO_PATH_MAP: Record<ActiveView, string> = {
  landing: '/',
  shop: '/shop',
  'product-detail': '/product',
  cart: '/cart',
  checkout: '/checkout',
  dashboard: '/account',
  wishlist: '/wishlist',
  notifications: '/notifications',
  support: '/support',
  auth: '/auth',
  admin: '/admin',
  'ai-scan': '/ai-scan',
};

const PATH_TO_VIEW_MAP: Record<string, ActiveView> = {
  '/': 'landing',
  '/shop': 'shop',
  '/product': 'product-detail',
  '/cart': 'cart',
  '/checkout': 'checkout',
  '/account': 'dashboard',
  '/wishlist': 'wishlist',
  '/notifications': 'notifications',
  '/support': 'support',
  '/auth': 'auth',
  '/login': 'auth',
  '/admin': 'admin',
  '/ai-scan': 'ai-scan',
};

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export const RouterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [routeState, setRouteState] = useState<RouteState>(() => {
    const pathname = window.location.pathname || '/';
    const view = PATH_TO_VIEW_MAP[pathname] || 'landing';
    const searchParams = new URLSearchParams(window.location.search);
    const query: Record<string, string> = {};
    searchParams.forEach((val, key) => {
      query[key] = val;
    });

    return {
      path: pathname,
      view,
      params: {},
      query,
    };
  });

  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname || '/';
      const view = PATH_TO_VIEW_MAP[pathname] || 'landing';
      const searchParams = new URLSearchParams(window.location.search);
      const query: Record<string, string> = {};
      searchParams.forEach((val, key) => {
        query[key] = val;
      });

      setRouteState({
        path: pathname,
        view,
        params: {},
        query,
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (
    view: ActiveView, 
    params: Record<string, string> = {}, 
    query: Record<string, string> = {}
  ) => {
    const path = VIEW_TO_PATH_MAP[view] || '/';
    const queryString = new URLSearchParams(query).toString();
    const fullPath = queryString ? `${path}?${queryString}` : path;

    window.history.pushState({ view, params }, '', fullPath);
    setRouteState({
      path,
      view,
      params,
      query,
    });
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <RouterContext.Provider 
      value={{ 
        routeState, 
        navigate, 
        goBack, 
        currentPath: routeState.path 
      }}
    >
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
};
