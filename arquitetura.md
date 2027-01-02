# Arquitetura do Projeto Perfumaria

## Visão Geral

Plataforma web de demonstração (Nível 1) para venda de perfumes, com foco em três etapas: catálogo, página do produto e pedido pelo WhatsApp. O objetivo é demonstrar a identidade visual e os fluxos de navegação antes da plataforma completa (Níveis 2 e 3).

---

## Funcionalidades Principais

- **Catálogo de perfumes** — Listagem com filtro de busca, exibição de dados textuais e placeholders de imagem.
- **Página do perfume** — Descrição, notas olfativas (saída, corpo, fundo), volume, família e ocasião.
- **Pedido pelo WhatsApp** — Botão que gera URL `wa.me` com mensagem preenchida contendo nome do perfume, família, volume, preço unitário, quantidade e total.
- **Seletor de quantidade** — Na página do produto, quantidade sempre começa em 1; ao alterar, o total é recalculado e a mensagem do WhatsApp é atualizada.
- **Teste de indicação** — Fluxo de 3 perguntas (ocasião, intensidade, família) que recomenda um perfume baseado na maior pontuação.
- **Webhook da WhatsApp Cloud API** — Endpoints `GET` (validação handshake) e `POST` (processamento de eventos, log do payload e envio automático de resposta).

---

## Tech Stack

- **Next.js 16** (App Router) — Server Components por padrão, Client Components marcados com `'use client'`.
- **React 19** + **React DOM 19**.
- **TypeScript** — Tipagem estrita, `tsconfig.json` com `strict: true`.
- **Vitest** — Framework de testes; 48 testes passando em 6 arquivos.
- **CSS Modules / CSS global** — Estilização com variáveis CSS ( `--vinho`, `--creme`, `--dourado`, etc.) definidas em `src/app/globals.css`.
- **Intl.NumberFormat** — Formatação de preço em reais (`formatarPreco`).
- **Variáveis de ambiente** — `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_TOKEN`, `PHONE_NUMBER_ID`, `NEXT_PUBLIC_WHATSAPP_NUMERO`.

---

## Estrutura de Pastas Principais

```
src/
├── app/                    — Rotas Next.js (App Router)
│   ├── page.tsx            — Home (hero, diferenciais, mais vendidos, essência)
│   ├── catalogo/page.tsx   — Catálogo com filtro de busca
│   ├── perfumes/[id]/page.tsx — Página do produto (detalhes + WhatsApp)
│   └── api/whatsapp/route.tsx — Webhook GET/POST + helper enviarMensagemWhatsApp
├── components/             — Componentes React reutilizáveis
│   ├── PerfumeCard.tsx     — Card de perfume (home/catálogo)
│   ├── BestSellerCard.tsx  — Card "destaque" (mais vendidos)
│   ├── ProdutoPedido.tsx   — Seletor de quantidade + total + botão WhatsApp (cliente)
│   ├── SiteNav.tsx         — Navigação principal
│   └── CookieNotice.tsx    — Aviso de LGPD
├── lib/
│   ├── perfumes.ts         — Type `Perfume`, dados estáticos (perfumes.json), `formatarPreco`
│   ├── whatsapp.ts         — Funções auxiliares: `buildWhatsAppOrderMessage`, `buildWhatsAppUrl`, `enviarMensagemWhatsApp` (novamente), `getWhatsAppNumero`, `WHATSAPP_NUMERO_DEMONSTRACAO`
│   ├── recommend.ts        — Lógica do quiz de recomendação
│   └── quizData.ts         — Perguntas e opções do teste de indicação
├── tests/                  — Suíte de testes Vitest (48 testes em 6 arquivos)
└── docs/                   — Documentação de design e specs
```

---

## Fluxo de Dados

1. **Home → Catálogo → Produto** — Navegação via `next/link` para `/perfumes/[id]`.
2. **Dados de perfume** — Vindos de `src/lib/perfumes.ts` (importa `perfumes.json` estático). `generateStaticParams()` gera parâmetros estáticos para geração SSG.
3. **Mensagem WhatsApp** — Montada por `buildWhatsAppOrderMessage(perfume, quantidade)` que retorna uma string formatada com:
   - Nome do perfume
   - Família olfativa
   - Volume
   - Preço unitário
   - Quantidade (mínimo 1)
   - Total (preço × quantidade)
4. **Webhook** — Recebe payload da Meta, verifica estrutura `entry.messages[0].type === 'text'`, extrai `from` e `text.body`, e chama `enviarMensagemWhatsApp` para enviar uma resposta automática pela Graph API v25.0.

---

## Componentes Importantes

| Componente | Responsabilidade |
|---|---|
| `PerfumeCard` | Renderiza imagem, nome, família, preço e link “Ver detalhes” para a página do produto. |
| `BestSellerCard` | Versão “destaque” usada na seção “Mais vendidos” da home; antes trazia “Pedir no WhatsApp”, agora apenas liga para detalhes. |
| `ProdutoPedido` | Componente client-side (`'use client'`) com estado de quantidade (starts at 1), botões +/-, total em tempo real e chamada para `enviarMensagemWhatsApp`. |
| `ProdutoPage` | Página server-side que recebe `perfume` via parâmetro, renderiza ficha técnica e inclui `<ProdutoPedido />`. |
| `enviarMensagemWhatsApp` | Função movida para `lib/whatsapp.ts`; faz POST em `https://graph.facebook.com/v25.0/{phoneNumberId}/messages` com header `Authorization: Bearer {WHATSAPP_TOKEN}`. |

---

## Decisões de Design

- **Placeholders de imagem** — Como não há fotos definidas, usa-se SVGs/placeholders genéricos (`/images/perfumes/{id}.jpg` como convenção, mas o código aceita `imagem: null` e exibe “Foto em breve”).
- **Quantidade mínima 1** — O seletor impede que o usuário diminua abaixo de 1 (`Math.max(1, atual - 1)`).
- **Total recalculado** — Sempre que a quantidade muda, o total (`preço × quantidade`) é atualizado na UI e na mensagem do WhatsApp.
- **Webhook sem banco de dados** — O endpoint apenas faz `console.log` do payload e envia uma resposta automática; persitência de mensagens ficaria para o Nível 2.
- **Token de verificação via env** — `WHATSAPP_VERIFY_TOKEN` lido de `process.env`; não hardcoded para facilitar deploy em diferentes ambientes.

---

## Testes

- 6 arquivos de teste (`home.test.tsx`, `catalog.test.tsx`, `product.test.tsx`, `data.test.tsx`, `quiz.test.tsx`, `recommend.test.tsx`).
- Todos os testes passam com `npm test -- --run`.
- Os testes de `product.test.tsx` cobram: geração de parâmetros estáticos, renderização de nome/descrição/notas, existência do botão “Pedir no WhatsApp” com href correto, e os novos testes de seletor de quantidade.

---

## Próximos Passos (Roadmap)

- Nível 2: painel para o lojista editar o catálogo, persitência de pedidos, chat com o WhatsApp Business API.
- Níveis 3+: integração com logística, IA para descrição de notas, checkout interno, cupons, relatórios de acesso.