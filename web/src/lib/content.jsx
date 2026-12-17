import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

const ContentContext = createContext(null);

/**
 * One fetch of /api/content feeds the whole public site. The admin panel keeps
 * its own copy so an edit can be reflected immediately without a page reload.
 */
export function ContentProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });

  const load = useCallback(async () => {
    setState((current) => ({ ...current, status: current.data ? 'refreshing' : 'loading' }));
    try {
      const data = await api.get('/api/content');
      setState({ status: 'ready', data, error: null });
      return data;
    } catch (error) {
      setState({ status: 'error', data: null, error });
      return null;
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <ContentContext.Provider value={{ ...state, reload: load }}>{children}</ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}
