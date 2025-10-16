import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ServiceWorkerRegistrar } from '../components/ServiceWorkerRegistrar';

export const metadata: Metadata = {
  title: 'Multi-Pay Transactions',
  description: 'Aggregate and browse transactions from multiple payment apps',
  manifest: '/manifest.json',
  themeColor: '#0ea5e9',
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="sticky top-0 z-10 border-b border-black/5 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-gray-900/70">
          <div className="container-safe px-4 py-3 flex items-center gap-3">
            <Link href="/" className="text-lg font-semibold tracking-tight">💳 Multi-Pay</Link>
            <div className="ml-auto flex items-center gap-3">
              <Link href="/" className="px-3 py-1.5 rounded-md text-sm bg-brand text-white hover:bg-brand-dark">Home</Link>
              <Link href="#import" className="px-3 py-1.5 rounded-md text-sm border border-gray-200 dark:border-gray-700">Import</Link>
            </div>
          </div>
        </header>
        <main className="container-safe px-4 pb-24 pt-4">{children}</main>
        <ServiceWorkerRegistrar />
      </body>
    </html>
  );
}
