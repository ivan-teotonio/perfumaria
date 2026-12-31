import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  FAMILIA_ROTULOS,
  INTENSIDADE_ROTULOS,
  OCASIAO_ROTULOS,
  formatarPreco,
  perfumes,
} from '@/lib/perfumes';
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/lib/whatsapp';

type ProdutoPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return perfumes.map((perfume) => ({ id: perfume.id }));
}

export async function generateMetadata({ params }: ProdutoPageProps): Promise<Metadata> {
  const { id } = await params;
  const perfume = perfumes.find((item) => item.id === id);

  return {
    title: perfume ? `${perfume.nome} — Perfumaria` : 'Perfume não encontrado — Perfumaria',
  };
}

export default async function ProdutoPage({ params }: ProdutoPageProps) {
  const { id } = await params;
  const perfume = perfumes.find((item) => item.id === id);

  if (!perfume) {
    notFound();
  }

  const whatsappUrl = buildWhatsAppUrl(buildWhatsAppOrderMessage(perfume));

  return (
    <article className="product">
      <Link href="/catalogo" className="product__voltar">
        ← Voltar ao catálogo
      </Link>

      <div className="product__grid">
        {perfume.imagem ? (
          <Image
            src={perfume.imagem}
            alt={perfume.nome}
            width={640}
            height={800}
            unoptimized
            className="product__imagem"
          />
        ) : (
          <div
            role="img"
            aria-label={`Imagem provisória de ${perfume.nome}`}
            className="product__placeholder"
          >
            <span aria-hidden="true">Foto em breve</span>
          </div>
        )}

        <div className="product__info">
          <h1 className="product__nome">{perfume.nome}</h1>
          <p className="product__preco">{formatarPreco(perfume.preco)}</p>

          <dl className="product__fichas">
            <div>
              <dt>Família</dt>
              <dd>{FAMILIA_ROTULOS[perfume.familia]}</dd>
            </div>
            <div>
              <dt>Ocasião</dt>
              <dd>{OCASIAO_ROTULOS[perfume.ocasiao]}</dd>
            </div>
            <div>
              <dt>Intensidade</dt>
              <dd>{INTENSIDADE_ROTULOS[perfume.intensidade]}</dd>
            </div>
            <div>
              <dt>Volume</dt>
              <dd>{perfume.volume}</dd>
            </div>
          </dl>

          <p className="product__descricao">{perfume.descricao}</p>

          <section className="product__notas" aria-label="Notas olfativas">
            <h2>Notas olfativas</h2>
            <dl>
              <div>
                <dt>Saída</dt>
                <dd>{perfume.notas.saida}</dd>
              </div>
              <div>
                <dt>Corpo</dt>
                <dd>{perfume.notas.corpo}</dd>
              </div>
              <div>
                <dt>Fundo</dt>
                <dd>{perfume.notas.fundo}</dd>
              </div>
            </dl>
          </section>

          {whatsappUrl ? (
            <a
              className="product__whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pedir no WhatsApp
            </a>
          ) : (
            <p className="product__whatsapp-indisponivel" role="status">
              Pedido pelo WhatsApp indisponível no momento.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
