/** Número usado apenas na demonstração do Nível 1; ainda não é o número final da loja. */
export const WHATSAPP_NUMERO_DEMONSTRACAO = '81987970471';

function normalizarNumero(bruto: string | null | undefined): string | null {
  if (!bruto) {
    return null;
  }

  const digitos = bruto.replace(/\D/g, '');
  if (digitos.length < 10 || digitos.length > 15) {
    return null;
  }

  return digitos;
}

export function getWhatsAppNumero(): string | null {
  const configurado = process.env.NEXT_PUBLIC_WHATSAPP_NUMERO;
  return normalizarNumero(configurado === undefined ? WHATSAPP_NUMERO_DEMONSTRACAO : configurado);
}

/**
 * Monta a URL do WhatsApp com o nome do perfume como texto da mensagem.
 * Retorna null quando o número está faltando ou é inválido.
 */
export function buildWhatsAppUrl(nomePerfume: string, numero?: string | null): string | null {
  const digitos = numero === undefined ? getWhatsAppNumero() : normalizarNumero(numero);
  if (!digitos) {
    return null;
  }

  return `https://wa.me/${digitos}?text=${encodeURIComponent(nomePerfume.trim())}`;
}
