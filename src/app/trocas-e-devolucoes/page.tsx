import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trocas e Devoluções — Perfumaria',
};

export default function TrocasEDevolucoesPage() {
  return (
    <article className="legal-page">
      <h1>Trocas e Devoluções</h1>
      <p>
        Este texto descreve, de forma provisória para a demonstração do Nível 1, as regras de troca
        e devolução de pedidos feitos pelo WhatsApp.
      </p>

      <h2>Prazo para desistência</h2>
      <p>
        Compras feitas à distância podem ser canceladas em até 7 dias corridos após o recebimento,
        conforme o Código de Defesa do Consumidor.
      </p>

      <h2>Condições do produto</h2>
      <p>
        Para troca ou devolução, o perfume deve estar lacrado, sem indícios de uso, e acompanhado
        da embalagem original.
      </p>

      <h2>Como solicitar</h2>
      <p>
        Entre em contato pelo WhatsApp da loja informando o número do pedido e o motivo da
        solicitação. A loja orientará os próximos passos.
      </p>

      <h2>Reembolso</h2>
      <p>
        Após a conferência do produto, o reembolso é feito pelo mesmo meio de pagamento utilizado
        na compra, dentro do prazo legal.
      </p>
    </article>
  );
}
