import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CatalogPage from '@/app/catalogo/page';
import PerfumeCard from '@/components/PerfumeCard';
import type { Perfume } from '@/lib/perfumes';

async function renderCatalog(busca?: string) {
  const element = await CatalogPage({
    searchParams: Promise.resolve(busca === undefined ? {} : { busca }),
  });
  return render(element);
}

const perfumes = JSON.parse(
  readFileSync(resolve(__dirname, '..', 'data', 'perfumes.json'), 'utf-8'),
) as Perfume[];

const ROTULOS = {
  familia: {
    citrico: 'Cítrico',
    floral: 'Floral',
    amadeirado: 'Amadeirado',
    oriental: 'Oriental',
    gourmand: 'Gourmand',
    aquatico: 'Aquático',
  },
  ocasiao: {
    dia: 'Dia a dia',
    trabalho: 'Trabalho e estudo',
    noite: 'Noite e festas',
  },
  intensidade: {
    leve: 'Leve',
    media: 'Moderada',
    intensa: 'Intensa',
  },
} as const;

describe('catálogo de perfumes', () => {
  it('lista todos os perfumes do arquivo de dados', async () => {
    await renderCatalog();

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(perfumes.length);

    perfumes.forEach((perfume, indice) => {
      expect(
        within(cards[indice]).getByRole('heading', { name: perfume.nome }),
      ).toBeInTheDocument();
    });
  });

  it('mostra os campos principais de cada perfume', async () => {
    await renderCatalog();

    for (const perfume of perfumes) {
      const card = screen.getByRole('article', { name: perfume.nome });

      expect(within(card).getByText(perfume.descricao)).toBeInTheDocument();
      expect(
        within(card).getByText(ROTULOS.familia[perfume.familia as keyof typeof ROTULOS.familia]),
      ).toBeInTheDocument();
      expect(
        within(card).getByText(ROTULOS.ocasiao[perfume.ocasiao as keyof typeof ROTULOS.ocasiao]),
      ).toBeInTheDocument();
      expect(
        within(card).getByText(
          ROTULOS.intensidade[perfume.intensidade as keyof typeof ROTULOS.intensidade],
        ),
      ).toBeInTheDocument();

      const imagem = within(card).getByRole('img', { name: perfume.nome });
      expect(imagem).toHaveAttribute('src', `/images/perfumes/${perfume.id}.jpg`);

      expect(within(card).getByText(perfume.notas.saida)).toBeInTheDocument();
      expect(within(card).getByText(perfume.notas.corpo)).toBeInTheDocument();
      expect(within(card).getByText(perfume.notas.fundo)).toBeInTheDocument();
    }
  });

  it('cada card aponta para a página do perfume', async () => {
    await renderCatalog();

    for (const perfume of perfumes) {
      const card = screen.getByRole('article', { name: perfume.nome });
      const link = within(card).getByRole('link', { name: new RegExp(perfume.nome) });
      expect(link).toHaveAttribute('href', `/perfumes/${perfume.id}`);
    }
  });

  it('filtra o catálogo pela busca ignorando acentos e maiúsculas', async () => {
    await renderCatalog('NOITE AMBAR');

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(1);
    expect(screen.getByRole('article', { name: 'Noite Âmbar' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Limpar busca' })).toHaveAttribute('href', '/catalogo');
  });

  it('encontra perfumes também pelas notas olfativas', async () => {
    await renderCatalog('ambar');

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(2);
    expect(screen.getByRole('article', { name: 'Madeira Serena' })).toBeInTheDocument();
    expect(screen.getByRole('article', { name: 'Noite Âmbar' })).toBeInTheDocument();
  });

  it('filtra o catálogo por família olfativa', async () => {
    await renderCatalog('floral');

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(1);
    expect(screen.getByRole('article', { name: 'Jardim de Maio' })).toBeInTheDocument();
  });

  it('mostra mensagem quando nenhum perfume é encontrado', async () => {
    await renderCatalog('perfume inexistente');

    expect(screen.queryAllByRole('article')).toHaveLength(0);
    expect(screen.getByText(/Nenhum perfume encontrado/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver catálogo completo' })).toHaveAttribute(
      'href',
      '/catalogo',
    );
  });

  it('renderiza PerfumeCard isoladamente com imagem quando houver', () => {
    const perfume = { ...perfumes[0], imagem: '/imagens/exemplo.jpg' };

    render(<PerfumeCard perfume={perfume} />);

    const imagem = screen.getByRole('img', { name: perfume.nome });
    expect(imagem).toHaveAttribute('src', '/imagens/exemplo.jpg');
  });
});
