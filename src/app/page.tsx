import PerfumeCard from '@/components/PerfumeCard';
import { perfumes } from '@/lib/perfumes';

export default function CatalogPage() {
  return (
    <section className="catalog">
      <h1 className="catalog__titulo">Catálogo de perfumes</h1>
      <p className="catalog__intro">
        Conheça os perfumes disponíveis e fale com a loja pelo WhatsApp para fazer seu pedido.
      </p>

      <div className="catalog__grade">
        {perfumes.map((perfume) => (
          <PerfumeCard key={perfume.id} perfume={perfume} />
        ))}
      </div>
    </section>
  );
}
