'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function SiteNav() {
  const pathname = usePathname();
  const inicioAtivo = pathname === '/';
  const catalogoAtivo = pathname === '/catalogo' || pathname.startsWith('/perfumes');
  const testeAtivo = pathname === '/teste-de-indicacao';

  return (
    <nav className="site-nav" aria-label="Navegação principal">
      <Link href="/" aria-current={inicioAtivo ? 'page' : undefined}>
        Início
      </Link>
      <Link href="/catalogo" aria-current={catalogoAtivo ? 'page' : undefined}>
        Catálogo
      </Link>
      <Link href="/teste-de-indicacao" aria-current={testeAtivo ? 'page' : undefined}>
        Teste de indicação
      </Link>
      <Link href="/#nossa-essencia">Nossa essência</Link>
    </nav>
  );
}
