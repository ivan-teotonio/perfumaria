import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/page';
import { FAMILIA_ROTULOS, formatarPreco, perfumes } from '@/lib/perfumes';
import { buildWhatsAppOrderMessage } from '@/lib/whatsapp';

const destaques = perfumes.filter((perfume) => perfume.maisVendido);

describe('home redesenhada', () => {
  it('mantém as seções na ordem pedida', () => {
    const { container } = render(<HomePage />);
    const secoes = container.querySelectorAll('section');

    expect(secoes).toHaveLength(4);
    expect(secoes[0]).toHaveClass('hero');
    expect(secoes[1]).toHaveClass('diferenciais');
    expect(secoes[2]).toHaveClass('mais-vendidos');
    expect(secoes[3]).toHaveClass('essencia');
  });

  it('mostra o hero com título, subtítulo, botão vinho e imagem de frascos', () => {
    render(<HomePage />);

    const hero = screen.getByRole('heading', { level: 1 });
    expect(hero).toHaveTextContent('Um perfume para cada momento seu.');

    const botao = screen.getByRole('link', { name: 'Fazer o teste de indicação' });
    expect(botao).toHaveAttribute('href', '/teste-de-indicacao');
    expect(botao).toHaveClass('hero__botao');

    const imagem = screen.getByRole('img', {
      name: 'Frascos de perfume sobre pedra clara com flores secas',
    });
    expect(imagem).toHaveAttribute('src', '/images/hero-frascos.jpg');
  });

  it('exibe a faixa com 4 diferenciais confirmados pelo PRD', () => {
    render(<HomePage />);

    const faixa = screen.getByRole('region', { name: 'Nossos diferenciais' });
    const itens = within(faixa).getAllByRole('listitem');
    expect(itens).toHaveLength(4);

    expect(within(faixa).getByText('Pedido pelo WhatsApp')).toBeInTheDocument();
    expect(within(faixa).getByText('Teste de indicação')).toBeInTheDocument();
    expect(within(faixa).getByText('Notas olfativas')).toBeInTheDocument();
    expect(within(faixa).getByText('Funciona no celular')).toBeInTheDocument();
  });

  it('lista 4 perfis em "Mais vendidos" com foto, nome, família, preço e botão de WhatsApp', () => {
    render(<HomePage />);

    expect(destaques).toHaveLength(4);

    const secao = screen.getByRole('region', { name: 'Mais vendidos' });
    const cards = within(secao).getAllByRole('article');
    expect(cards).toHaveLength(4);

    destaques.forEach((perfume, indice) => {
      const card = cards[indice];

      const imagem = within(card).getByRole('img', { name: perfume.nome });
      expect(imagem).toHaveAttribute('src', `/images/perfumes/${perfume.id}.jpg`);
      expect(
        within(card).getByRole('heading', { name: perfume.nome }),
      ).toBeInTheDocument();
      expect(
        within(card).getByText(FAMILIA_ROTULOS[perfume.familia]),
      ).toBeInTheDocument();
      const preco = card.querySelector('.destaque-card__preco');
      expect(preco?.textContent?.replace(/\u00a0/g, ' ')).toBe(
        formatarPreco(perfume.preco).replace(/\u00a0/g, ' '),
      );

      const botao = within(card).getByRole('link', { name: 'Pedir no WhatsApp' });
      expect(botao).toHaveAttribute(
        'href',
        `https://wa.me/5581987970471?text=${encodeURIComponent(
          buildWhatsAppOrderMessage(perfume),
        )}`,
      );
      expect(botao).toHaveAttribute('target', '_blank');
    });
  });

  it('mostra o bloco "Nossa essência" com texto e imagem', () => {
    render(<HomePage />);

    const secao = document.getElementById('nossa-essencia');
    expect(secao).not.toBeNull();

    const conteudo = secao as HTMLElement;
    expect(
      within(conteudo).getByRole('heading', { name: 'Nossa essência' }),
    ).toBeInTheDocument();
    expect(
      within(conteudo).getByRole('img', {
        name: 'Frasco de perfume entre flores secas e tecido em tons claros',
      }),
    ).toHaveAttribute('src', '/images/nossa-essencia.jpg');
    expect(within(conteudo).getByText(/escolher um perfume pede calma/i)).toBeInTheDocument();
  });

  it('não inclui carrinho, login, pagamento ou newsletter', () => {
    const { container } = render(<HomePage />);
    const texto = container.textContent?.toLowerCase() ?? '';

    expect(texto).not.toContain('carrinho');
    expect(texto).not.toContain('newsletter');
    expect(texto).not.toContain('login');
    expect(texto).not.toContain('pagamento');
  });
});
