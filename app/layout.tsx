import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import 'devicon/devicon.min.css';
import 'lenis/dist/lenis.css';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['600', '700'], style: ['italic'], variable: '--font-logo' });

export const metadata: Metadata = {
  title: 'Felipe Sakai | Developer Portfolio',
  description: 'Premium futuristic developer portfolio with a SaaS dashboard aesthetic.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
