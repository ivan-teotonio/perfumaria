import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const raiz = resolve(__dirname, '..');

function lerJson(caminhoRelativo: string): unknown {
  const caminho = resolve(raiz, caminhoRelativo);
  expect(existsSync(caminho)).toBe(true);
  return JSON.parse(readFileSync(caminho, 'utf-8'));
}

const FAMILIAS = ['citrico', 'floral', 'amadeirado', 'oriental', 'gourmand', 'aquatico'];
const OCASIOES = ['dia', 'trabalho', 'noite'];
const INTENSIDADES = ['leve', 'media', 'intensa'];

describe('dados do Nível 1', () => {
  it('carrega os perfumes provisórios com os campos esperados', () => {
    const perfumes = lerJson('data/perfumes.json') as Array<Record<string, any>>;

    expect(Array.isArray(perfumes)).toBe(true);
    expect(perfumes).toHaveLength(6);

    for (const perfume of perfumes) {
      expect(typeof perfume.id).toBe('string');
      expect(typeof perfume.nome).toBe('string');
      expect(FAMILIAS).toContain(perfume.familia);
      expect(OCASIOES).toContain(perfume.ocasiao);
      expect(INTENSIDADES).toContain(perfume.intensidade);
      expect(typeof perfume.descricao).toBe('string');
      expect(typeof perfume.volume).toBe('string');
      expect(typeof perfume.preco).toBe('number');
      expect(perfume.preco).toBeGreaterThan(0);
      expect(typeof perfume.maisVendido).toBe('boolean');
      expect(typeof perfume.imagem).toBe('string');
      expect(perfume.imagem).toMatch(new RegExp(`^/images/perfumes/${perfume.id}\\.jpg$`));
      expect(
        existsSync(resolve(raiz, 'public', perfume.imagem.replace(/^\//, ''))),
      ).toBe(true);
      expect(typeof perfume.notas.saida).toBe('string');
      expect(typeof perfume.notas.corpo).toBe('string');
      expect(typeof perfume.notas.fundo).toBe('string');
    }

    const ids = perfumes.map((perfume) => perfume.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('inclui as fotos da home na pasta pública', () => {
    expect(existsSync(resolve(raiz, 'public', 'images', 'hero-frascos.jpg'))).toBe(true);
    expect(existsSync(resolve(raiz, 'public', 'images', 'nossa-essencia.jpg'))).toBe(true);
  });

  it('carrega as perguntas do teste de indicação com opções e pesos', () => {
    const quiz = lerJson('data/quiz.json') as {
      perguntas: Array<{ id: string; titulo: string; opcoes: Array<{ valor: string; rotulo: string }> }>;
      pesos: Record<string, number>;
    };

    expect(quiz.perguntas.map((pergunta) => pergunta.id)).toEqual([
      'ocasiao',
      'intensidade',
      'familia',
    ]);

    for (const pergunta of quiz.perguntas) {
      expect(typeof pergunta.titulo).toBe('string');
      expect(Array.isArray(pergunta.opcoes)).toBe(true);
      expect(pergunta.opcoes.length).toBeGreaterThan(1);
      for (const opcao of pergunta.opcoes) {
        expect(typeof opcao.valor).toBe('string');
        expect(typeof opcao.rotulo).toBe('string');
      }
    }

    expect(quiz.pesos).toEqual({ familia: 3, ocasiao: 2, intensidade: 1 });
  });
});
