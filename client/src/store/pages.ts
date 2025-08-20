import { create } from 'zustand';
import type { Page } from '@shared/schema';

type PagesState = {
  pages: Page[];
  currentId: string;
  setCurrent: (id: string) => void;
  upsert: (page: Page) => void;
  remove: (id: string) => void;
  loadFromStorage: () => void;
  saveToStorage: () => void;
};

const defaultPages: Page[] = [
  { id: 'home', name: 'Home', json: '' },
  { id: 'about', name: 'About', json: '' },
];

export const usePages = create<PagesState>((set, get) => ({
  pages: defaultPages,
  currentId: 'home',
  
  setCurrent: (id) => set({ currentId: id }),
  
  upsert: (page) => {
    const pages = get().pages;
    const idx = pages.findIndex(p => p.id === page.id);
    if (idx >= 0) {
      pages[idx] = { ...pages[idx], ...page };
    } else {
      pages.push(page);
    }
    set({ pages: [...pages] });
    get().saveToStorage();
  },
  
  remove: (id) => {
    set({ pages: get().pages.filter(p => p.id !== id) });
    get().saveToStorage();
  },
  
  loadFromStorage: () => {
    try {
      const stored = localStorage.getItem('craft-pages');
      if (stored) {
        const pages = JSON.parse(stored);
        set({ pages });
      }
    } catch (error) {
      console.error('Failed to load pages from storage:', error);
    }
  },
  
  saveToStorage: () => {
    try {
      localStorage.setItem('craft-pages', JSON.stringify(get().pages));
    } catch (error) {
      console.error('Failed to save pages to storage:', error);
    }
  },
}));
