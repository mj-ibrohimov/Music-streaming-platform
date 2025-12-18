'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';
import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import LocalStorageSync from './LocalStorageSync';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <LocalStorageSync />
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 pb-24">{children}</main>
        <MusicPlayer />
      </div>
    </Provider>
  );
}


