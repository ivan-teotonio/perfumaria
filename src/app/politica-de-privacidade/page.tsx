import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Política de Privacidade — Perfumaria',
};

export default function PoliticaDePrivacidadePage() {
  return (
    <article className="legal-page">
      <h1>Política de Privacidade</h1>
      <p>
        Esta página descreve, de forma provisória para a demonstração do Nível 1, como os dados
        pessoais são tratados em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº
        13.709/2018).
      </p>

      <h2>Dados coletados</h2>
      <p>
        Não é necessário criar conta para navegar pelo catálogo ou fazer o teste de indicação. Os
        dados informados por você somente são enviados quando você decide iniciar uma conversa
        pelo WhatsApp.
      </p>

      <h2>Uso das informações</h2>
      <p>
        As informações compartilhadas pelo WhatsApp são usadas apenas para atender ao pedido,
        tirar dúvidas e concluir a compra.
      </p>

      <h2>Cookies</h2>
      <p>
        Usamos cookies e armazenamento local para lembrar preferências simples, como o aviso de
        cookies já aceito, e para entender como o site é utilizado.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Você pode solicitar a confirmação, o acesso, a correção ou a exclusão dos seus dados
        entrando em contato pelo WhatsApp da loja.
      </p>

      <h2>Contato</h2>
      <p>
        Para dúvidas sobre esta política, fale com a loja pelo WhatsApp. Este texto é provisório e
        será revisado antes da publicação oficial.
      </p>
    </article>
  );
}
