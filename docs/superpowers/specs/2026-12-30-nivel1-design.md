# Design doc: Nivel 1 - Demonstracao (Plataforma web para perfumaria)

## Intent and the why
O cliente quer uma plataforma web para vender perfumes em tres etapas: vitrine com pedido pelo WhatsApp, loja virtual e operacao com IA e logistica. O foco desta iteracao e uma demonstracao do Nivel 1, limitada a: catalogo, pagina de cada perfume com notas olfativas, teste de indicacao e botao de pedido no WhatsApp.

## Goals
- Catalogo de perfumes (dados textuais; usar placeholders no lugar de fotos, pois nao ha fotos definidas) no celular e no computador (N1-01). Ha cerca de 50 perfumes (6 placeholders listados).
- Pagina de cada perfume: descricao e notas olfativas, corpo e fundo (N1-02).
- Botao de pedido que abre o WhatsApp da loja com o nome do perfume escrito (N1-03). (Numero da loja: 81 987970471, para a demonstracao.)
- Selecao de quantidade na pagina do produto (N1-07). A quantidade comeca em 1 e e somada ao preco unitario; o total e incluido na mensagem enviada ao WhatsApp.
- Teste de indicacao: poucas perguntas, recomenda um perfume do catalogo (N1-04). Detalhes: fluxo, perguntas, pontuacao, perfumes placeholders, resultado.
- WhatsApp Business: conta criada, com catalogo e respostas rapidas (N1-05).
- Metricas basicas: o lojista consegue ver os acessos (N1-06).

## Non-goals
- Sem pagamento no site, sem checkout, sem sacola, sem cupons, sem chatbot de menu (isso e Nivel 2).
- Painel para o lojista editar o catalogo: fica para depois da reuniao, mas o design ja deve prever isso.

## Anti-goals
- Nao refazer a identidade visual nem migrar os dados existentes (o PRD exige que a base evolua sem perder dados nem refazer a identidade visual).

## Constraints
- Funcionar bem no celular.
- Seguir a LGPD: politica de privacidade, consentimento para mensagens e aviso de cookies.
- Publicar regras de troca e devolucao.
- Nao guardar dados de cartao (isso fica com o gateway).
- HTTPS, login protegido no painel (mas o painel nao existe no Nivel 1).
- Nao ha fotos e nem cores definidas: usar placeholders.

## Approaches
1. Implementar somente o Nivel 1 (demonstracao) - escolhida.
2. Implementar a plataforma completa (Niveis 1-3).
3. Implementar somente o Nivel 2.
A abordagem 1 foi escolhida porque permite uma demonstracao rapida e focada (catalogo, pagina do perfume, teste de indicacao e pedido via WhatsApp).

## How decisions (as they were decided)
- Escopo da demonstracao: catalogo, pagina do perfume com notas olfativas, teste de indicacao e botao de pedido no WhatsApp.
- Sem fotos e cores: usar placeholders.
- A reuniao e dia 2 (nao dia 3).
- O painel para o lojista editar o catalogo fica para depois da reuniao, mas o design ja deve prever isso.
- Teste de indicacao detalhado: fluxo (botao "Fazer o teste de indicacao" na pagina inicial e no menu; uma pergunta por tela com "Pergunta X de 3"; tocar em uma opcao avanca para a proxima; botao "Voltar" a partir da pergunta 2; sem cadastro e sem pedir dados pessoais), perguntas (ocasao, intensidade, familia), pontuacao (familia igual=3, ocasao igual=2, intensidade igual=1; vence a maior soma; empate: quem acertou a familia; se continuar, o primeiro do catalogo), perfumes (listados), resultado (titulo "Nossa indicação para você", imagem, nome e descricao; botoes "Ver este perfume" e "Refazer o teste").

## What's left to the builder (open questions)
- Quantos perfumes sao, e quem cadastra? -> Cerca de 50 (6 placeholders listados).
- No Nivel 1, o lojista precisa editar o catalogo? -> Nao na demonstracao; o painel fica para depois da reuniao, mas o design ja deve prever isso.
- Ja ha fotos e nem cores? -> Nao ha fotos e nem cores definidas: usar placeholders.
- O numero do WhatsApp da loja? -> 81 987970471 (usado para a demonstracao; ainda nao final).
- O numero do WhatsApp pode ser usado depois na API? -> Sim, pode ser usado depois da API.
- Como funcionam as entregas, e a transportadora aceita perfume? -> Irrelevante para o Nivel 1 (logistica e Nivel 3).
- Qual o orcamento e a data final? -> Em aberto.





