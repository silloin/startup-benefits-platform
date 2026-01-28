// src/app/layout.tsx
import type { Metadata } from 'next';
import { Navigation } from '@/components';
import './globals.css';

export const metadata: Metadata = {
  title: 'Startup Benefits Platform',
  description: 'Exclusive deals and partnerships for early-stage startups',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-dark text-white">
        <Navigation />
        {children}
      </body>
    </html>
  );
}
