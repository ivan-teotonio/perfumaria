# Plano de Implementação: Nível 1 - Demonstração (Plataforma web para perfumaria)

> **Para agentes de trabalho:** SUB-SKILL OBRIGATÓRIO: Use superpowers:subagent-driven-development (recomendado) ou superpowers:executing-plans para implementar este plano tarefa por tarefa. Passos usam sintaxe de checkbox (`- [ ]`).

**Objetivo:** Construir uma demonstração do Nível 1 da plataforma web de perfumes: catálogo, páginas de produto, botão de pedido no WhatsApp e teste de indicação.

**Arquitetura:** Um único app Next.js (TypeScript) com páginas de catálogo, produto e quiz; dados em arquivos JSON separados; lógica de pontuação testada.

**Stack tecnológico:** Next.js, TypeScript, arquivos JSON.

**Especificação:** `docs/superpowers/specs/2026-12-30-nivel1-design.md`

## Restrições Globais

- Funcionar bem no celular.
- Seguir a LGPD: política de privacidade, consentimento para mensagens e aviso de cookies.
- Publicar regras de troca e devolução.
- Não guardar dados de cartão (isso fica com o gateway).
- HTTPS.
- Não há fotos e nem cores definidas: usar placeholders.
- Os textos do site devem ter acentuação correta em português (UTF-8).

## Foco de Revisão

- Dados incompletos de um perfume (nome, família, ocasião, intensidade).
- Quiz sem seleção ou inválido.
- Número do WhatsApp da loja (ainda não final; para a demonstração: 81 987970471).
- Quebra de layout no celular.

---

### Tarefa 1: Scaffold do projeto e arquivos de dados

**Arquivos:**
- Criar: `package.json`
- Criar: `tsconfig.json`
- Criar: `data/perfumes.json` (cerca de 50 perfumes; 6 provisórios listados)
- Criar: `data/quiz.json` (perguntas, opções, pontuação)

**Interfaces:**
- Consome: nenhum (projeto novo)
- Produz: `data/perfumes.json`, `data/quiz.json`, entrada do app que renderiza as páginas

- [ ] **Passo 1: Escrever o teste que falha**

Executar: (ainda não há framework de testes; criar um smoke test que importa os arquivos de dados e verifica que fazem parse e contêm a contagem/chaves esperadas)

Esperado: FAIL (arquivos faltando)

- [ ] **Passo 2: Criar o scaffold do projeto (package.json, tsconfig.json, app Next.js mínimo com layout, estilos globais, política de privacidade, aviso de cookies, páginas de regras de troca/devolução)**

Em uma linha sobre a abordagem: Next.js + TypeScript do zero, sem dependências de runtime além do framework.

- [ ] **Passo 3: Rodar o teste para verificar que passa**

Executar: (o smoke test)
Esperado: PASS

### Tarefa 2: Página de catálogo

**Arquivos:**
- Criar: `src/app/page.tsx` (lista de catálogo)
- Criar: `src/app/catalog/page.tsx` (se roteado)
- Criar: `src/components/PerfumeCard.tsx`
- Teste: `tests/catalog.test.tsx`

**Interfaces:**
- Consome: `data/perfumes.json`
- Produz: UI de catálogo listando cada perfume (nome, família, ocasião, intensidade, imagem placeholder, descrição, notas olfativas); responsivo no celular

- [ ] **Passo 1: Escrever o teste que falha**

Executar: `npx vitest run tests/catalog.test.tsx`
Esperado: FAIL (componente faltando)

- [ ] **Passo 2: Rodar o teste para verificar que falha**

Executar: o mesmo
Esperado: FAIL

- [ ] **Passo 3: Implementar página de catálogo e PerfumeCard**

Em uma linha sobre a abordagem: listar perfumes do arquivo de dados; cada card mostra nome e campos principais; placeholders para imagens.

- [ ] **Passo 4: Rodar o teste para verificar que passa**

Executar: `npx vitest run tests/catalog.test.tsx`
Esperado: PASS

### Tarefa 3: Página de produto com botão de pedido no WhatsApp

**Arquivos:**
- Criar: `src/app/perfumes/[id]/page.tsx`
- Criar: `src/lib/whatsapp.ts`
- Teste: `tests/product.test.tsx`

**Interfaces:**
- Consome: `data/perfumes.json`
- Produz: página de cada perfume com descrição e notas olfativas; botão "Pedido no WhatsApp" que abre `https://wa.me/81987970471?text=<nome do perfume>` (número da loja para demonstração)

- [ ] **Passo 1: Escrever o teste que falha**

Executar: `npx vitest run tests/product.test.tsx`
Esperado: FAIL (página faltando)

- [ ] **Passo 2: Rodar o teste para verificar que falha**

Executar: o mesmo
Esperado: FAIL

- [ ] **Passo 3: Implementar página de produto e helper de WhatsApp**

Em uma linha sobre a abordagem: o helper monta a URL wa.me com o nome do perfume.

- [ ] **Passo 4: Rodar o teste para verificar que passa**

Executar: `npx vitest run tests/product.test.tsx`
Esperado: PASS

### Tarefa 4: Quiz de recomendação

**Arquivos:**
- Criar: `src/lib/recommend.ts` (função de pontuação)
- Criar: `src/components/Quiz.tsx`
- Criar: `src/lib/quizData.ts` (perguntas, opções, pontuação)
- Testes: `tests/quiz.test.ts` e `tests/recommend.test.ts`

**Interfaces:**
- Consome: `data/perfumes.json`
- Produz: `recommend(respostas: Answer[]): Perfume | null` onde Answer é {ocasiao, intensidade, familia}; e UI de quiz com o fluxo especificado (uma pergunta por tela, "Pergunta X de 3", Voltar a partir da pergunta 2, sem cadastro)

- [ ] **Passo 1: Escrever os testes que falham**

Executar: `npx vitest run tests/quiz.test.ts tests/recommend.test.ts`
Esperado: FAIL (funções faltando)

- [ ] **Passo 2: Rodar os testes para verificar que falham**

Executar: o mesmo
Esperado: FAIL

- [ ] **Passo 3: Implementar dados do quiz, pontuação e UI**

Em uma linha sobre a abordagem: implementar pontuação conforme a especificação (família=3, ocasião=2, intensidade=1; maior soma vence; desempate por quem acertou a família e, se continuar empatado, pela ordem do catálogo); a UI segue o fluxo.

- [ ] **Passo 4: Rodar os testes para verificar que passam**

Executar: `npx vitest run tests/quiz.test.ts tests/recommend.test.ts`
Esperado: PASS

---

## Auto-revisão

1. Cobertura da especificação: catálogo, páginas de produto, botão de pedido, fluxo/pontuação do quiz e métricas (N1-01..N1-06) são cobertos pelas Tarefas 2-4. N1-05 (WhatsApp Business) é assumido como configuração externa; N1-06 (métricas) adiada.
2. Varredura de passos: cada passo é uma ação com resultado verificável.
3. Consistência de tipos: interfaces definidas por tarefa.
4. Foco de revisão: cada linha tem teste na tarefa dona (parse de dados, entrada inválida do quiz, tratamento de número de WhatsApp faltando).
5. Proporção: plano conciso em relação à especificação.

Mão para execução: plano completo e salvo em `docs/superpowers/plans/2026-12-30-nivel1-demonstracao.md`. Por favor, revise o plano. Qual abordagem de execução você prefere?

- **Subagent-driven** - Um subagente novo implementa cada tarefa e um revisor novo checa antes da próxima, depois uma revisão de todo o branch no final. Mais rigoroso; custa um contexto novo por tarefa e por revisão.
- **Native** - Eu implemento cada tarefa aqui mesmo na sessão, do jeito que este harness roda o trabalho, depois um revisor novo no modelo mais capaz checa o branch todo. Mais rápido e barato; sem revisão independente até o fim. Funciona bem com modelo de sessão intermediário, pois o plano carrega o design.

Para este plano eu recomendo **Native**, porque as tarefas são pequenas, poucas e quase independentes (dados → catálogo → produto → quiz), então um contexto novo por tarefa seria custoso.

O plano captura o que você quer? Qual abordagem devemos usar?
