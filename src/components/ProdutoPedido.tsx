'use client';

import { useState } from 'react';
import { formatarPreco } from '@/lib/perfumes';
import { buildWhatsAppOrderMessage, buildWhatsAppUrl } from '@/lib/whatsapp';
import type { PerfumeParaPedido } from '@/lib/whatsapp';

type ProdutoPedidoProps = {
  perfume: PerfumeParaPedido;
};

export default function ProdutoPedido({ perfume }: ProdutoPedidoProps) {
  const [quantidade, setQuantidade] = useState(1);
  const total = perfume.preco * quantidade;
  const whatsappUrl = buildWhatsAppUrl(buildWhatsAppOrderMessage(perfume, quantidade));

  function diminuirQuantidade() {
    setQuantidade((atual) => Math.max(1, atual - 1));
  }

  function aumentarQuantidade() {
    setQuantidade((atual) => atual + 1);
  }

  return (
    <div className="product__pedido">
      <div className="product__quantidade" aria-label="Quantidade do pedido">
        <span className="product__quantidade-rotulo">Quantidade</span>
        <div className="product__quantidade-controles">
          <button
            type="button"
            className="product__quantidade-botao"
            onClick={diminuirQuantidade}
            aria-label="Diminuir quantidade"
          >
            −
          </button>
          <span className="product__quantidade-valor" aria-live="polite">
            {quantidade}
          </span>
          <button
            type="button"
            className="product__quantidade-botao"
            onClick={aumentarQuantidade}
            aria-label="Aumentar quantidade"
          >
            +
          </button>
        </div>
        <p className="product__total">Total: {formatarPreco(total)}</p>
      </div>

      {whatsappUrl ? (
        <a
          className="product__whatsapp"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Pedir no WhatsApp
        </a>
      ) : (
        <p className="product__whatsapp-indisponivel" role="status">
          Pedido pelo WhatsApp indisponível no momento.
        </p>
      )}
    </div>
  );
}
