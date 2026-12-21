import '@fontsource/noto-sans-bengali/400.css';
import '@fontsource/noto-sans-bengali/700.css';
import type { Metadata, Viewport } from 'next';
import { AppProvider } from '@/components/AppContext';
import { Header, TabBar } from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'Zillurs Deutschweg – B2 Beruf',
  description: 'Learn German for work through a story, in Bangla, English and German.',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f1e7' },
    { media: '(prefers-color-scheme: dark)', color: '#11191a' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Header />
          {children}
          <TabBar />
        </AppProvider>
      </body>
    </html>
  );
}
