import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Perfume } from '@/lib/perfumes';
import { recommend, type Answer } from '@/lib/recommend';

const perfumes = JSON.parse(
  readFileSync(resolve(__dirname, '..', 'data', 'perfumes.json'), 'utf-8'),
) as Perfume[];

const porId = (id: string) => {
  const perfume = perfumes.find((item) => item.id === id);
  if (!perfume) {
    throw new Error(`Perfume de teste não encontrado: ${id}`);
  }
  return perfume;
};

describe('recommend', () => {
  it('retorna o perfume que combina com todas as respostas', () => {
    const respostas: Answer[] = [{ ocasiao: 'dia', intensidade: 'leve', familia: 'citrico' }];
    expect(recommend(respostas)).toEqual(porId('brisa-citrica'));
  });

  it('aceita respostas parciais separadas por pergunta', () => {
    const respostas: Answer[] = [
      { ocasiao: 'noite' },
      { intensidade: 'intensa' },
      { familia: 'oriental' },
    ];
    expect(recommend(respostas)).toEqual(porId('noite-ambar'));
  });

  it('soma os pesos família=3, ocasião=2 e intensidade=1 e escolhe a maior soma', () => {
    // Jardim de Maio: família floral (3) + ocasião dia (2) = 5
    // Brisa Cítrica: ocasião dia (2) + intensidade leve (1) = 3
    const respostas: Answer[] = [{ ocasiao: 'dia', intensidade: 'leve', familia: 'floral' }];
    expect(recommend(respostas)).toEqual(porId('jardim-de-maio'));
  });

  it('em empate de soma, vence quem acertou a família', () => {
    // Doce Encanto: família gourmand (3) = 3
    // Maré Alta: ocasião trabalho (2) + intensidade leve (1) = 3
    const respostas: Answer[] = [{ ocasiao: 'trabalho', intensidade: 'leve', familia: 'gourmand' }];
    expect(recommend(respostas)).toEqual(porId('doce-encanto'));
  });

  it('em empate de soma e de família, vence o primeiro do catálogo', () => {
    // Brisa Cítrica e Jardim de Maio empatam em ocasião dia (2), nenhum acerta a família
    const respostas: Answer[] = [{ ocasiao: 'dia' }];
    expect(recommend(respostas)).toEqual(perfumes[0]);
  });

  it('retorna null quando não há respostas válidas', () => {
    expect(recommend([])).toBeNull();
    expect(recommend([{}])).toBeNull();
    expect(
      recommend([{ ocasiao: 'madrugada' as Answer['ocasiao'], familia: 'doce' as Answer['familia'] }]),
    ).toBeNull();
  });

  it('ignora valores inválidos e usa apenas os critérios válidos', () => {
    const respostas: Answer[] = [
      { ocasiao: 'trabalho', intensidade: 'forte' as Answer['intensidade'] },
      { familia: 'amadeirado' },
    ];
    expect(recommend(respostas)).toEqual(porId('madeira-serena'));
  });

  it('ignora perfumes com dados incompletos no catálogo', () => {
    const incompleto = {
      id: 'incompleto',
      nome: '',
      familia: 'citrico',
      ocasiao: 'dia',
      intensidade: 'leve',
      descricao: '',
      notas: { saida: '', corpo: '', fundo: '' },
      volume: '',
      imagem: null,
    } as Perfume;

    const catalogo = [incompleto, porId('brisa-citrica')];
    const respostas: Answer[] = [{ ocasiao: 'dia', intensidade: 'leve', familia: 'citrico' }];

    expect(recommend(respostas, catalogo)).toEqual(porId('brisa-citrica'));
  });

  it('retorna null se o catálogo não tiver nenhum perfume válido', () => {
    const respostas: Answer[] = [{ familia: 'floral' }];
    expect(recommend(respostas, [])).toBeNull();
  });
});
