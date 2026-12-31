import {
  perfumes as catalogoPadrao,
  type Familia,
  type Intensidade,
  type Ocasiao,
  type Perfume,
} from './perfumes';
import { pesos } from './quizData';

export type Answer = {
  ocasiao?: Ocasiao;
  intensidade?: Intensidade;
  familia?: Familia;
};

const OCASIOES_VALIDAS: ReadonlySet<string> = new Set(['dia', 'trabalho', 'noite']);
const INTENSIDADES_VALIDAS: ReadonlySet<string> = new Set(['leve', 'media', 'intensa']);
const FAMILIAS_VALIDAS: ReadonlySet<string> = new Set([
  'citrico',
  'floral',
  'amadeirado',
  'oriental',
  'gourmand',
  'aquatico',
]);

function perfumeValido(perfume: Perfume | null | undefined): perfume is Perfume {
  return Boolean(
    perfume &&
      typeof perfume.id === 'string' &&
      perfume.id.length > 0 &&
      typeof perfume.nome === 'string' &&
      perfume.nome.trim().length > 0 &&
      typeof perfume.familia === 'string' &&
      FAMILIAS_VALIDAS.has(perfume.familia) &&
      typeof perfume.ocasiao === 'string' &&
      OCASIOES_VALIDAS.has(perfume.ocasiao) &&
      typeof perfume.intensidade === 'string' &&
      INTENSIDADES_VALIDAS.has(perfume.intensidade),
  );
}

/**
 * Pontuação: família igual = 3, ocasião igual = 2, intensidade igual = 1.
 * Vence a maior soma; em empate, quem acertou a família; se continuar empatado,
 * o primeiro do catálogo. Retorna null quando nenhuma resposta é válida.
 */
export function recommend(
  respostas: Answer[],
  perfumes: Perfume[] = catalogoPadrao,
): Perfume | null {
  const respostasValidas: Answer = {};

  for (const resposta of respostas ?? []) {
    if (!resposta) {
      continue;
    }
    if (typeof resposta.ocasiao === 'string' && OCASIOES_VALIDAS.has(resposta.ocasiao)) {
      respostasValidas.ocasiao = resposta.ocasiao;
    }
    if (
      typeof resposta.intensidade === 'string' &&
      INTENSIDADES_VALIDAS.has(resposta.intensidade)
    ) {
      respostasValidas.intensidade = resposta.intensidade;
    }
    if (typeof resposta.familia === 'string' && FAMILIAS_VALIDAS.has(resposta.familia)) {
      respostasValidas.familia = resposta.familia;
    }
  }

  const temAlgumaResposta =
    respostasValidas.ocasiao !== undefined ||
    respostasValidas.intensidade !== undefined ||
    respostasValidas.familia !== undefined;

  if (!temAlgumaResposta) {
    return null;
  }

  let melhor: Perfume | null = null;
  let melhorPontuacao = -1;
  let melhorAcertouFamilia = false;

  for (const perfume of perfumes) {
    if (!perfumeValido(perfume)) {
      continue;
    }

    const acertouFamilia =
      respostasValidas.familia !== undefined && perfume.familia === respostasValidas.familia;

    let pontuacao = 0;
    if (acertouFamilia) {
      pontuacao += pesos.familia;
    }
    if (respostasValidas.ocasiao !== undefined && perfume.ocasiao === respostasValidas.ocasiao) {
      pontuacao += pesos.ocasiao;
    }
    if (
      respostasValidas.intensidade !== undefined &&
      perfume.intensidade === respostasValidas.intensidade
    ) {
      pontuacao += pesos.intensidade;
    }

    const venceNoDesempate =
      pontuacao === melhorPontuacao && acertouFamilia && !melhorAcertouFamilia;

    if (melhor === null || pontuacao > melhorPontuacao || venceNoDesempate) {
      melhor = perfume;
      melhorPontuacao = pontuacao;
      melhorAcertouFamilia = acertouFamilia;
    }
  }

  return melhor;
}
