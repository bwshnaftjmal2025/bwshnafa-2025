import { create } from 'zustand';
import { AppState } from '../types';

interface AppStore extends AppState {
  setDarkMode: (isDarkMode: boolean) => void;
  setLoading: (isLoading: boolean) => void;
  setLanguage: (language: string) => void;
}

export const useAppStore = create<AppStore>((set) => ({
  isDarkMode: false,
  isLoading: false,
  language: 'en',

  setDarkMode: (isDarkMode) =>
    set(() => ({
      isDarkMode,
    })),

  setLoading: (isLoading) =>
    set(() => ({
      isLoading,
    })),

  setLanguage: (language) =>
    set(() => ({
      language,
    })),
}));
