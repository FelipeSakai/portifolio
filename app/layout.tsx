import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import 'devicon/devicon.min.css';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Felipe Sakai | Developer Portfolio',
  description: 'Premium futuristic developer portfolio with a SaaS dashboard aesthetic.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
