import Link from 'next/link';
import PerfumeCard from '@/components/PerfumeCard';
import { perfumes } from '@/lib/perfumes';

export default function CatalogPage() {
  return (
    <section className="catalog">
      <h1 className="catalog__titulo">Catálogo de perfumes</h1>
      <p className="catalog__intro">
        Conheça os perfumes disponíveis e fale com a loja pelo WhatsApp para fazer seu pedido.
      </p>
      <div className="catalog__cta">
        <p>Não sabe qual escolher? Responda três perguntas e receba uma indicação.</p>
        <Link href="/teste-de-indicacao" className="catalog__cta-botao">
          Fazer o teste de indicação
        </Link>
      </div>

      <div className="catalog__grade">
        {perfumes.map((perfume) => (
          <PerfumeCard key={perfume.id} perfume={perfume} />
        ))}
      </div>
    </section>
  );
}
