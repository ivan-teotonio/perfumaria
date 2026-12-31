import Image from 'next/image';
import Link from 'next/link';
import {
  FAMILIA_ROTULOS,
  INTENSIDADE_ROTULOS,
  OCASIAO_ROTULOS,
  formatarPreco,
  type Perfume,
} from '@/lib/perfumes';

type PerfumeCardProps = {
  perfume: Perfume;
};

export default function PerfumeCard({ perfume }: PerfumeCardProps) {
  const tituloId = `perfume-${perfume.id}`;

  return (
    <article className="perfume-card" aria-labelledby={tituloId}>
      <Link href={`/perfumes/${perfume.id}`} className="perfume-card__link">
        {perfume.imagem ? (
          <Image
            src={perfume.imagem}
            alt={perfume.nome}
            width={640}
            height={800}
            unoptimized
            className="perfume-card__imagem"
          />
        ) : (
          <div
            role="img"
            aria-label={`Imagem provisória de ${perfume.nome}`}
            className="perfume-card__placeholder"
          >
            <span aria-hidden="true">Foto em breve</span>
          </div>
        )}

        <div className="perfume-card__conteudo">
          <h2 id={tituloId} className="perfume-card__nome">
            {perfume.nome}
          </h2>
          <p className="perfume-card__preco">{formatarPreco(perfume.preco)}</p>

          <dl className="perfume-card__fichas">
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

          <p className="perfume-card__descricao">{perfume.descricao}</p>

          <dl className="perfume-card__notas">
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

          <span className="perfume-card__ver">
            Ver detalhes <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </article>
  );
}
