import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Inter, Playfair_Display } from 'next/font/google';
import CookieNotice from '@/components/CookieNotice';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Perfumaria — Demonstração',
  description: 'Catálogo de perfumes, teste de indicação e pedido pelo WhatsApp.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <header className="site-header">
          <div className="container site-header__inner">
            <Link href="/" className="site-brand" aria-label="Perfumaria — Início">
              Perfumaria
            </Link>

            <nav className="site-nav" aria-label="Navegação principal">
              <Link href="/">Início</Link>
              <Link href="/catalogo">Catálogo</Link>
              <Link href="/teste-de-indicacao">Teste de indicação</Link>
              <Link href="/#nossa-essencia">Nossa essência</Link>
            </nav>

            <form className="site-search" action="/catalogo" method="get" role="search">
              <label htmlFor="busca" className="visually-hidden">
                Buscar perfumes
              </label>
              <input
                id="busca"
                name="busca"
                type="search"
                placeholder="Buscar perfume..."
                className="site-search__input"
              />
              <button type="submit" className="site-search__botao" aria-label="Buscar">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
              </button>
            </form>
          </div>
        </header>

        <main className="container site-main">{children}</main>

        <footer className="site-footer">
          <div className="container site-footer__inner">
            <div className="site-footer__marca">
              <Link href="/" className="site-footer__logo">
                Perfumaria
              </Link>
              <p>
                Vitrine de perfumes com notas olfativas, teste de indicação e pedido pelo WhatsApp.
              </p>
            </div>

            <div className="site-footer__coluna">
              <h2>Navegação</h2>
              <nav aria-label="Links do rodapé">
                <Link href="/">Início</Link>
                <Link href="/catalogo">Catálogo</Link>
                <Link href="/teste-de-indicacao">Teste de indicação</Link>
                <Link href="/#nossa-essencia">Nossa essência</Link>
              </nav>
            </div>

            <div className="site-footer__coluna">
              <h2>Institucional</h2>
              <nav aria-label="Links institucionais">
                <Link href="/politica-de-privacidade">Política de Privacidade</Link>
                <Link href="/trocas-e-devolucoes">Trocas e Devoluções</Link>
              </nav>
            </div>

            <div className="site-footer__coluna">
              <h2>Contato e redes</h2>
              <nav aria-label="Contato e redes sociais">
                <a href="https://wa.me/81987970471" target="_blank" rel="noopener noreferrer">
                  WhatsApp (81) 98797-0471
                </a>
                <a
                  href="#"
                  aria-label="Instagram (perfil provisório de demonstração)"
                  title="Perfil provisório de demonstração"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                  </svg>
                  <span>Instagram</span>
                </a>
              </nav>
            </div>
          </div>

          <div className="container site-footer__base">
            <p>
              © {new Date().getFullYear()} Perfumaria — demonstração Nível 1. Imagens, preços e
              dados provisórios.
            </p>
          </div>
        </footer>

        <CookieNotice />
      </body>
    </html>
  );
}
