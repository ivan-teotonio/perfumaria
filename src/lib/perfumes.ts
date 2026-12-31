import perfumesData from '../../data/perfumes.json';

export type Familia = 'citrico' | 'floral' | 'amadeirado' | 'oriental' | 'gourmand' | 'aquatico';
export type Ocasiao = 'dia' | 'trabalho' | 'noite';
export type Intensidade = 'leve' | 'media' | 'intensa';

export type Perfume = {
  id: string;
  nome: string;
  familia: Familia;
  ocasiao: Ocasiao;
  intensidade: Intensidade;
  descricao: string;
  notas: {
    saida: string;
    corpo: string;
    fundo: string;
  };
  volume: string;
  /** Preço provisório de demonstração, em reais. */
  preco: number;
  /** Marcação provisória de demonstração para a home. */
  maisVendido: boolean;
  imagem: string | null;
};

const FORMATADOR_PRECO = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatarPreco(preco: number): string {
  return FORMATADOR_PRECO.format(preco);
}

export const FAMILIA_ROTULOS: Record<Familia, string> = {
  citrico: 'Cítrico',
  floral: 'Floral',
  amadeirado: 'Amadeirado',
  oriental: 'Oriental',
  gourmand: 'Gourmand',
  aquatico: 'Aquático',
};

export const OCASIAO_ROTULOS: Record<Ocasiao, string> = {
  dia: 'Dia a dia',
  trabalho: 'Trabalho e estudo',
  noite: 'Noite e festas',
};

export const INTENSIDADE_ROTULOS: Record<Intensidade, string> = {
  leve: 'Leve',
  media: 'Moderada',
  intensa: 'Intensa',
};

export const perfumes: Perfume[] = perfumesData as Perfume[];
