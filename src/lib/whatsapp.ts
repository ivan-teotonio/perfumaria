import { FAMILIA_ROTULOS, formatarPreco, type Perfume } from './perfumes';

/** Número usado apenas na demonstração do Nível 1; ainda não é o número final da loja. */
export const WHATSAPP_NUMERO_DEMONSTRACAO = '5581987970471';

export type PerfumeParaPedido = Pick<Perfume, 'nome' | 'preco' | 'volume' | 'familia'>;

function normalizarNumero(bruto: string | null | undefined): string | null {
  if (!bruto) {
    return null;
  }

  let digitos = bruto.replace(/\D/g, '');
  if (!digitos) {
    return null;
  }

  // Números locais brasileiros (DDD + número) precisam do código do país no wa.me.
  if (digitos.length === 10 || digitos.length === 11) {
    digitos = `55${digitos}`;
  }

  if (digitos.length < 12 || digitos.length > 15) {
    return null;
  }

  return digitos;
}

export function getWhatsAppNumero(): string | null {
  const configurado = process.env.NEXT_PUBLIC_WHATSAPP_NUMERO;
  return normalizarNumero(configurado === undefined ? WHATSAPP_NUMERO_DEMONSTRACAO : configurado);
}

/** Monta a URL de contato do WhatsApp, já com o código do país. */
export function buildWhatsAppContactUrl(numero?: string | null): string | null {
  const digitos = numero === undefined ? getWhatsAppNumero() : normalizarNumero(numero);
  return digitos ? `https://wa.me/${digitos}` : null;
}

function formatarValor(valor: number): string {
  return formatarPreco(valor).replace(/\u00a0/g, ' ');
}

/** Monta a mensagem completa do pedido com os dados do perfume escolhido. */
export function buildWhatsAppOrderMessage(perfume: PerfumeParaPedido, quantidade = 1): string {
  const qtd = Math.max(1, Math.trunc(quantidade));

  return [
    'Olá! Gostaria de fazer um pedido:',
    '',
    `• Perfume: ${perfume.nome}`,
    `• Família olfativa: ${FAMILIA_ROTULOS[perfume.familia]}`,
    `• Volume: ${perfume.volume}`,
    `• Preço unitário: ${formatarValor(perfume.preco)}`,
    `• Quantidade: ${qtd}`,
    `• Total: ${formatarValor(perfume.preco * qtd)}`,
    '',
    'Pode confirmar disponibilidade, prazo de entrega e formas de pagamento?',
  ].join('\n');
}

/**
 * Monta a URL do WhatsApp com a mensagem codificada.
 * Retorna null quando o número está faltando ou é inválido.
 */
export function buildWhatsAppUrl(mensagem: string, numero?: string | null): string | null {
  const contato = buildWhatsAppContactUrl(numero);
  if (!contato) {
    return null;
  }

  return `${contato}?text=${encodeURIComponent(mensagem.trim())}`;
}
