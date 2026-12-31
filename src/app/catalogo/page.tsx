import type { Metadata } from 'next';
import PerfumeCard from '@/components/PerfumeCard';
import { FAMILIA_ROTULOS, perfumes } from '@/lib/perfumes';

export const metadata: Metadata = {
  title: 'Catálogo de perfumes — Perfumaria',
  description: 'Conheça os perfumes disponíveis, suas notas olfativas e faça seu pedido pelo WhatsApp.',
};

type CatalogoPageProps = {
  searchParams?: Promise<{ busca?: string | string[] }>;
};

function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export default async function CatalogoPage({ searchParams }: CatalogoPageProps) {
  const params = searchParams ? await searchParams : {};
  const buscaBruta = Array.isArray(params.busca) ? params.busca[0] : params.busca;
  const busca = (buscaBruta ?? '').trim();
  const termo = normalizar(busca);

  const perfumesFiltrados = termo
    ? perfumes.filter((perfume) => {
        const campos = [
          perfume.nome,
          FAMILIA_ROTULOS[perfume.familia],
          perfume.descricao,
          perfume.notas.saida,
          perfume.notas.corpo,
          perfume.notas.fundo,
        ];
        return campos.some((campo) => normalizar(campo).includes(termo));
      })
    : perfumes;

  return (
    <section className="catalog">
      <h1 className="catalog__titulo">Catálogo de perfumes</h1>
      <p className="catalog__intro">
        Conheça os perfumes disponíveis e fale com a loja pelo WhatsApp para fazer seu pedido.
      </p>

      {busca && (
        <p className="catalog__resultado" role="status">
          {perfumesFiltrados.length === 1
            ? `1 perfume encontrado para “${busca}”.`
            : `${perfumesFiltrados.length} perfumes encontrados para “${busca}”.`}
        </p>
      )}

      {perfumesFiltrados.length > 0 ? (
        <div className="catalog__grade">
          {perfumesFiltrados.map((perfume) => (
            <PerfumeCard key={perfume.id} perfume={perfume} />
          ))}
        </div>
      ) : (
        <p className="catalog__vazio">
          Nenhum perfume encontrado para “{busca}”. Tente buscar por outro nome, família ou nota.
        </p>
      )}
    </section>
  );
}
