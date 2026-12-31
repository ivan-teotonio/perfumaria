# PRD - Plataforma web para perfumaria

30 de dez. de 2026 · @Ivan

## Visão geral

A plataforma vende perfumes em três etapas: vitrine com pedido pelo WhatsApp, loja virtual e operação com IA e logística. A base deve evoluir sem perder dados nem refazer a identidade visual.

| Usuário | O que precisa fazer |
| --- | --- |
| Visitante | Conhecer os perfumes, receber uma indicação e pedir |
| Comprador (nível 2) | Pagar no site e receber o pedido |
| Lojista | Cadastrar produtos, controlar estoque e acompanhar vendas |

**Como medir o sucesso** (metas a definir com o cliente):

- Nível 1: cliques em “Pedir pelo WhatsApp” e testes concluídos.
- Nível 2: taxa de conversão e pedidos pagos sem atendimento humano.
- Nível 3: recompra, ticket médio e conversas resolvidas pela IA.

## Nível 1: vitrine e WhatsApp

Sem pagamento no site; a venda é fechada por uma pessoa no WhatsApp.

| ID | Requisito | Está pronto quando |
| --- | --- | --- |
| N1-01 | Catálogo de perfumes | Mostra foto, volume e informações essenciais, no celular e no computador |
| N1-02 | Página de cada perfume | Tem endereço próprio, descrição e notas de saída, corpo e fundo |
| N1-03 | Botão de pedido | Abre o WhatsApp da loja com o nome do perfume já escrito |
| N1-04 | Teste de indicação | Faz poucas perguntas e recomenda um perfume do catálogo |
| N1-05 | WhatsApp Business | Conta criada, com catálogo e respostas rápidas |
| N1-06 | Métricas básicas | Lojista consegue ver os acessos |

## Nível 2: loja virtual

Inclui o nível 1, adaptado para compra no site.

| ID | Requisito | Está pronto quando |
| --- | --- | --- |
| N2-01 | Painel de produtos e estoque | Área com login para editar perfumes, preços, fotos, notas e saldo |
| N2-02 | Filtros | Filtra por família, intensidade, ocasião, preço e disponibilidade |
| N2-03 | Sacola | Guarda os itens, ajusta quantidades e mostra o subtotal |
| N2-04 | Pix e cartão | Pix confirma o pedido sozinho; cartão é processado pelo gateway |
| N2-05 | Google Analytics e Pixel | Registram visualização, sacola, início do checkout e compra |
| N2-06 | Chatbot de menu | Descobre o gosto do cliente e sugere ofertas |
| N2-07 | Cupons | Lojista cria; checkout valida e aplica |
| N2-08 | Avise-me | Guarda o contato, com autorização, e avisa na volta do estoque |
| N2-09 | Presente com recado | Pedido registra a marcação e a mensagem |

**Proposta a confirmar:** incluir já no nível 2 um frete fixo ou por região e o registro de clientes e pedidos.

## Nível 3: operação com IA e logística

Inclui o nível 2.

| ID | Requisito | Está pronto quando |
| --- | --- | --- |
| N3-01 | Banco de clientes | Mostra contato, compras e status de cada pedido |
| N3-02 | Painel de vendas | Exibe faturamento, pedidos e ticket médio por período |
| N3-03 | IA no WhatsApp | Responde sobre notas e fixação, recomenda e passa para uma pessoa quando preciso |
| N3-04 | Frete em tempo real | Calcula prazo e valor pelo CEP |
| N3-05 | Avisos de envio | Envia despachado, em trânsito e entregue, com link de rastreio |
| N3-06 | Favoritos | Cliente salva perfumes e encontra depois |
| N3-07 | Lembrete de recompra | Envia no ciclo estimado do frasco, só a quem autorizou |
| N3-08 | Resumo semanal | Dono recebe os indicadores da semana no WhatsApp |

## Requisitos gerais e tecnologia

- Funcionar bem no celular.
- Seguir a LGPD: política de privacidade, consentimento para mensagens e aviso de cookies.
- Publicar regras de troca e devolução.
- Usar HTTPS, login protegido no painel e cópia de segurança do banco.
- Não guardar dados de cartão; isso fica com o gateway.

| Parte | Sugestão |
| --- | --- |
| Site e painel | Next.js com TypeScript |
| Banco de dados | PostgreSQL, desde o nível 1 |
| Pagamento | Mercado Pago ou Asaas |
| WhatsApp | Aplicativo Business no nível 1; API oficial da Meta nos níveis 2 e 3 |
| Frete | Melhor Envio |

**Custos recorrentes, separados do desenvolvimento:**

- Hospedagem e banco de dados.
- WhatsApp API: R$ 0,3217 por mensagem de marketing e R$ 0,035 nas demais; 1.000 respostas de atendimento grátis por mês.
- Taxas do gateway e uso da IA.

## Prazos e perguntas em aberto

Estimativa inicial para um desenvolvedor; depende das respostas abaixo e das horas disponíveis.

| Entrega | Prazo |
| --- | --- |
| Nível 1 | 2 a 4 semanas |
| Nível 2 | mais 6 a 10 semanas |
| Nível 3 | mais 6 a 10 semanas |

- [ ] Quantos perfumes são, e quem cadastra?
- [ ] No nível 1, o lojista precisa editar o catálogo?
- [ ] Já há fotos, logo e cores?
- [ ] O número do WhatsApp pode ser usado depois na API?
- [ ] Como funcionam as entregas, e a transportadora aceita perfume?
- [ ] Qual é o orçamento e a data desejada?
