import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CatalogPage from '@/app/page';
import PerfumeCard from '@/components/PerfumeCard';
import type { Perfume } from '@/lib/perfumes';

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
  it('lista todos os perfumes do arquivo de dados', () => {
    render(<CatalogPage />);

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(perfumes.length);

    perfumes.forEach((perfume, indice) => {
      expect(
        within(cards[indice]).getByRole('heading', { name: perfume.nome }),
      ).toBeInTheDocument();
    });
  });

  it('mostra os campos principais de cada perfume', () => {
    render(<CatalogPage />);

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

      expect(
        within(card).getByRole('img', { name: `Imagem provisória de ${perfume.nome}` }),
      ).toBeInTheDocument();

      expect(within(card).getByText(perfume.notas.saida)).toBeInTheDocument();
      expect(within(card).getByText(perfume.notas.corpo)).toBeInTheDocument();
      expect(within(card).getByText(perfume.notas.fundo)).toBeInTheDocument();
    }
  });

  it('cada card aponta para a página do perfume', () => {
    render(<CatalogPage />);

    for (const perfume of perfumes) {
      const card = screen.getByRole('article', { name: perfume.nome });
      const link = within(card).getByRole('link', { name: new RegExp(perfume.nome) });
      expect(link).toHaveAttribute('href', `/perfumes/${perfume.id}`);
    }
  });

  it('renderiza PerfumeCard isoladamente com imagem quando houver', () => {
    const perfume = { ...perfumes[0], imagem: '/imagens/exemplo.jpg' };

    render(<PerfumeCard perfume={perfume} />);

    const imagem = screen.getByRole('img', { name: perfume.nome });
    expect(imagem).toHaveAttribute('src', '/imagens/exemplo.jpg');
  });
});
