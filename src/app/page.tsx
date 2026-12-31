import Link from 'next/link';
import BestSellerCard from '@/components/BestSellerCard';
import { perfumes } from '@/lib/perfumes';

const diferenciais = [
  {
    titulo: 'Pedido pelo WhatsApp',
    texto: 'Fale com a loja e faça seu pedido direto na conversa.',
    icone: (
      <>
        <path d="M20 11.5a8.5 8.5 0 0 1-12.7 7.4L4 20l1.2-3.2A8.5 8.5 0 1 1 20 11.5Z" />
        <path d="M8.5 11.5h7M8.5 14.5h4.5" />
      </>
    ),
  },
  {
    titulo: 'Teste de indicação',
    texto: 'Responda três perguntas e receba um perfume do catálogo.',
    icone: (
      <>
        <path d="M12 3.5 14.4 9l5.9.5-4.5 3.9 1.4 5.8L12 16.2 6.8 19.2l1.4-5.8L3.7 9.5 9.6 9 12 3.5Z" />
      </>
    ),
  },
  {
    titulo: 'Notas olfativas',
    texto: 'Veja a saída, o corpo e o fundo de cada perfume antes de escolher.',
    icone: (
      <>
        <path d="M9 3.5h6M10 3.5v5.2L5.6 17a3 3 0 0 0 2.7 4.3h7.4a3 3 0 0 0 2.7-4.3L14 8.7V3.5" />
        <path d="M7.2 14.5h9.6" />
      </>
    ),
  },
  {
    titulo: 'Funciona no celular',
    texto: 'Navegue pelo catálogo e peça pelo WhatsApp no celular ou no computador.',
    icone: (
      <>
        <rect x="7" y="3" width="10" height="18" rx="2" />
        <path d="M11 17.5h2" />
      </>
    ),
  },
];

export default function HomePage() {
  const maisVendidos = perfumes.filter((perfume) => perfume.maisVendido).slice(0, 4);

  return (
    <>
      <section className="hero" aria-labelledby="hero-titulo">
        <div className="hero__texto">
          <p className="hero__chamada">Perfumaria</p>
          <h1 id="hero-titulo" className="hero__titulo">
            Um perfume para cada momento seu.
          </h1>
          <p className="hero__subtitulo">
            Conheça nossa seleção, descubra as notas olfativas de cada perfume e faça seu pedido
            direto pelo WhatsApp.
          </p>
          <Link href="/teste-de-indicacao" className="hero__botao">
            Fazer o teste de indicação
          </Link>
        </div>

        <div className="hero__midia">
          <img
            src="/images/hero-frascos.jpg"
            alt="Frascos de perfume sobre pedra clara com flores secas"
            width={1400}
            height={1750}
            fetchPriority="high"
            decoding="async"
            className="hero__imagem"
          />
        </div>
      </section>

      <section className="diferenciais" aria-label="Nossos diferenciais">
        <ul className="diferenciais__lista">
          {diferenciais.map((item) => (
            <li key={item.titulo} className="diferencial">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="diferencial__icone"
              >
                {item.icone}
              </svg>
              <h3 className="diferencial__titulo">{item.titulo}</h3>
              <p className="diferencial__texto">{item.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mais-vendidos" aria-labelledby="mais-vendidos-titulo">
        <div className="secao__cabecalho">
          <div>
            <p className="secao__sobretitulo">Seleção da casa</p>
            <h2 id="mais-vendidos-titulo" className="secao__titulo">
              Mais vendidos
            </h2>
          </div>
          <Link href="/catalogo" className="secao__link">
            Ver catálogo completo
          </Link>
        </div>

        <div className="mais-vendidos__grade">
          {maisVendidos.map((perfume) => (
            <BestSellerCard key={perfume.id} perfume={perfume} />
          ))}
        </div>
      </section>

      <section id="nossa-essencia" className="essencia" aria-labelledby="essencia-titulo">
        <div className="essencia__texto">
          <p className="secao__sobretitulo">Sobre a Perfumaria</p>
          <h2 id="essencia-titulo" className="secao__titulo">
            Nossa essência
          </h2>
          <p>
            Acreditamos que escolher um perfume pede calma. Cada fragrância tem uma história
            contada pelas suas notas: o que se sente ao abrir o frasco, o que floresce no corpo e o
            que permanece no fundo.
          </p>
          <p>
            Por isso, reunimos aqui a descrição e as notas de saída, corpo e fundo de cada opção.
            Quando a dúvida bater, o teste de indicação ajuda a encontrar o perfume que combina com
            a sua ocasião, a intensidade que você prefere e a família olfativa que mais agrada.
          </p>
          <Link href="/catalogo" className="essencia__link">
            Conhecer o catálogo
          </Link>
        </div>

        <div className="essencia__midia">
          <img
            src="/images/nossa-essencia.jpg"
            alt="Frasco de perfume entre flores secas e tecido em tons claros"
            width={1200}
            height={1799}
            loading="lazy"
            decoding="async"
            className="essencia__imagem"
          />
        </div>
      </section>
    </>
  );
}
