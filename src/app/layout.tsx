import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import CookieNotice from '@/components/CookieNotice';
import './globals.css';

export const metadata: Metadata = {
  title: 'Perfumaria — Demonstração',
  description: 'Catálogo de perfumes, teste de indicação e pedido pelo WhatsApp.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="site-header">
          <div className="container site-header__inner">
            <Link href="/" className="site-brand">
              Perfumaria
            </Link>
            <nav className="site-nav" aria-label="Navegação principal">
              <Link href="/">Catálogo</Link>
              <Link href="/teste-de-indicacao">Teste de indicação</Link>
            </nav>
          </div>
        </header>
        <main className="container site-main">{children}</main>
        <footer className="site-footer">
          <div className="container site-footer__inner">
            <span>Perfumaria — demonstração Nível 1</span>
            <nav aria-label="Links institucionais">
              <Link href="/politica-de-privacidade">Política de Privacidade</Link>
              <Link href="/trocas-e-devolucoes">Trocas e Devoluções</Link>
            </nav>
          </div>
        </footer>
        <CookieNotice />
      </body>
    </html>
  );
}
