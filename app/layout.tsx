import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Interface Prototype',
  description: 'A polished, frontend-only AI interface prototype built with Next.js, React, TypeScript, and Tailwind CSS.',
  keywords: ['AI', 'interface', 'chat', 'prototype', 'Next.js', 'React', 'TypeScript', 'Tailwind'],
  authors: [{ name: 'AI Interface Team' }],
  viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}