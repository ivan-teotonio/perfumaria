import Image from 'next/image';
import Link from 'next/link';
import { FAMILIA_ROTULOS, formatarPreco, type Perfume } from '@/lib/perfumes';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

type BestSellerCardProps = {
  perfume: Perfume;
};

export default function BestSellerCard({ perfume }: BestSellerCardProps) {
  const tituloId = `destaque-${perfume.id}`;
  const whatsappUrl = buildWhatsAppUrl(buildWhatsAppOrderMessage(perfume));

  return (
    <article className="destaque-card" aria-labelledby={tituloId}>
      <Link href={`/perfumes/${perfume.id}`} className="destaque-card__midia" tabIndex={-1}>
        {perfume.imagem ? (
          <Image
            src={perfume.imagem}
            alt={perfume.nome}
            width={480}
            height={600}
            unoptimized
            className="destaque-card__imagem"
          />
        ) : (
          <div
            role="img"
            aria-label={`Imagem provisória de ${perfume.nome}`}
            className="destaque-card__placeholder"
          >
            <svg
              width="44"
              height="44"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="18" y="5" width="12" height="6" rx="1" />
              <path d="M20 11v5c-5 2-8 7-8 13v9a5 5 0 0 0 5 5h14a5 5 0 0 0 5-5v-9c0-6-3-11-8-13v-5" />
              <path d="M17 26c3-2 6 2 9 0s6 2 8 0" />
            </svg>
            <span>Foto em breve</span>
          </div>
        )}
      </Link>

      <div className="destaque-card__conteudo">
        <p className="destaque-card__familia">{FAMILIA_ROTULOS[perfume.familia]}</p>
        <h3 id={tituloId} className="destaque-card__nome">
          <Link href={`/perfumes/${perfume.id}`}>{perfume.nome}</Link>
        </h3>
        <p className="destaque-card__preco">{formatarPreco(perfume.preco)}</p>

        {whatsappUrl ? (
          <a
            className="destaque-card__botao"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Pedir no WhatsApp
          </a>
        ) : (
          <span className="destaque-card__indisponivel">
            Pedido pelo WhatsApp indisponível no momento.
          </span>
        )}
      </div>
    </article>
  );
}
