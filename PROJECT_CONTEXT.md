# PROJECT CONTEXT & ENGINEERING GOVERNANCE

> **Importante para Agentes e Desenvolvedores**: Este documento estabelece o padrão obrigatório de governança de engenharia, versionamento, controle de Issues e Pull Requests para o projeto da Landing Page de Psicologia Clínica (Dra. Helena Vasconcelos).

---

## 📋 1. Padrão de Processo de Desenvolvimento

Qualquer alteração, correção ou nova funcionalidade neste repositório deve seguir rigorosamente o fluxo abaixo:

1. **Gestão de Issues no GitHub**:
   - Toda demanda deve estar associada a uma Issue no GitHub antes de iniciar o código.
   - As Issues são classificadas obrigatoriamente em uma das três categorias:
     - 🛠️ **Correção** (*Bugfix / Hotfix*)
     - 📈 **Melhoria** (*Refinamento de Design, UX ou Performance*)
     - ✨ **Nova função** (*Feature / Nova Seção / Módulo*)

2. **Gerenciamento de Entregas via Pull Requests (PRs)**:
   - O desenvolvimento deve ocorrer em branches isoladas e ser entregue via Pull Request.
   - Em **todo Pull Request**, é obrigatório incluir no corpo da descrição:
     - **Issue Relacionada**: Link ou número da Issue correspondente (ex: `Closes #01`).
     - **O que mudou**: Resumo técnico e visual das alterações implementadas.
     - **Como foi validado**: Testes executados (ex: `compile_applet`, `lint_applet`, testes visuais responsivos).
     - **Riscos, Limitações e Próximos Passos**: Análise de impacto, potenciais restrições técnicas e melhorias futuras.

---

## 🗂️ 2. Registro de Issues & Pull Requests do Projeto

Abaixo estão catalogadas as entregas e tarefas estruturadas para o projeto atual:

### ✨ Novas Funções (Features)
- **Issue #01: Estruturação Inicial da Landing Page Clínica**
  - *Categoria*: Nova função
  - *Descrição*: Criação da SPA em React 19 + Tailwind CSS para a Dra. Helena Vasconcelos (CRP 06/148920) com paleta editorial de linho quente, tipografia Cormorant Garamond e Plus Jakarta Sans.
  - *PR Relacionado*: **PR #01** — Implementação do Layout Base e Identidade Visual.
- **Issue #02: Simulador Interativo de Pré-Agendamento (CRO)**
  - *Categoria*: Nova função
  - *Descrição*: Bloco interativo onde o paciente seleciona modalidade (online/presencial), período e foco de atendimento para gerar mensagem formatada no WhatsApp.
  - *PR Relacionado*: **PR #02** — Módulo de Conversão e Integração com WhatsApp.
- **Issue #03: Carrossel Minimalista de Depoimentos**
  - *Categoria*: Nova função
  - *Descrição*: Seção de relatos anônimos com carrossel editorial e controles suaves para reforçar a validade e o acolhimento terapêutico.
  - *PR Relacionado*: **PR #05** — Adição da Seção de Depoimentos Anônimos.

### 📈 Melhorias (Enhancements)
- **Issue #04: Refinamento Estético Editorial (Anti-Slop & Museum Grid)**
  - *Categoria*: Melhoria
  - *Descrição*: Substituição de cartões padronizados por grade bento assimétrica, tipografia editorial e metadados sem caixas (*zero-pill discipline*).
  - *PR Relacionado*: **PR #03** — Refinamento de Design Museum-Grade e Modais de Especialidades.
- **Issue #05: Animações de Scroll Reveal com Framer Motion**
  - *Categoria*: Melhoria
  - *Descrição*: Aplicação de animações de opacidade e translação vertical (*y*) nas seções principais ao rolar a página.
  - *PR Relacionado*: **PR #06** — Animações de Scroll Reveal nas Seções de Conteúdo.
- **Issue #06: Selo Ético e Sigiloso Conforme Normas do CFP**
  - *Categoria*: Melhoria
  - *Descrição*: Inclusão de selo visual com ícone de escudo minimalista abaixo do retrato da profissional.
  - *PR Relacionado*: **PR #07** — Inclusão do Selo de Conformidade Ética CFP.
- **Issue #07: Barra de Progresso de Rolagem Superior**
  - *Categoria*: Melhoria
  - *Descrição*: Indicador sutil preenchido no topo do viewport conforme a navegação vertical.
  - *PR Relacionado*: **PR #08** — Barra Superior de Progresso de Scroll.

---

## 🚀 3. Histórico de Pull Requests (Padrão de Documentação)

### PR #01 — Estruturação Inicial da Landing Page (Issue #01)
- **Descrição**: Criação do componente principal `App.tsx` com Navbar glassmorphic, Hero assimétrica e rodapé ético.
- **Validação**: Execução bem-sucedida de `compile_applet` e `lint_applet` (TypeScript sem erros).
- **Riscos / Limitações**: Dependência de conexão com internet para carregar as fontes do Google Fonts (`Cormorant Garamond` e `Plus Jakarta Sans`).
- **Próximos Passos**: Implementar interatividade de agendamento e modais de detalhamento.

### PR #02 — Simulador de Pré-Agendamento & WhatsApp (Issue #02)
- **Descrição**: Adicionado widget interativo de preferências para montagem de link dinâmico para o WhatsApp da clínica.
- **Validação**: Teste de montagem de URL com codificação URI correta em múltiplos estados de formulário.
- **Riscos / Limitações**: Redirecionamento depende de o usuário possuir o aplicativo WhatsApp instalado ou web ativo.
- **Próximos Passos**: Adicionar validação de campos opcionais de nome.

### PR #03 — Redesign Editorial Museum-Grade (Issue #04)
- **Descrição**: Refinamento completo da identidade visual removendo padrões genéricos de IA, adotando paleta travertino e modais de eixos clínicos.
- **Validação**: Verificação de contraste WCAG AAA e teste de responsividade mobile-first.
- **Riscos / Limitações**: Nenhuma limitação técnica identificada.
- **Próximos Passos**: Inclusão de depoimentos e animações de scroll.

### PR #04 — Correção de Alinhamento e Tipografia (Issue #05 - Preparação)
- **Descrição**: Ajustes finos de espaçamento vertical e alinhamento de grid.
- **Validação**: Compilação e verificação de lint sem erros de tipos.
- **Riscos / Limitações**: Nenhuns.
- **Próximos Passos**: Implementar Framer Motion scroll reveal.

### PR #05 — Seção de Depoimentos Anônimos (Issue #03)
- **Descrição**: Criação do carrossel minimalista com transições fluidas e foco no sigilo terapêutico.
- **Validação**: Testes de clique nos botões de navegação e indicadores de página.
- **Riscos / Limitações**: Nenhum risco em animações desacopladas do layout principal.
- **Próximos Passos**: Integrar animações de scroll nas demais seções.

### PR #06 — Scroll Reveal Animation (Issue #05)
- **Descrição**: Adição de `whileInView` com viewport margin para as seções de cuidado e sobre a profissional.
- **Validação**: Verificação de fluidez a 60fps em navegadores modernos.
- **Riscos / Limitações**: Desativado em dispositivos com `prefers-reduced-motion` quando aplicável.
- **Próximos Passos**: Adicionar selo de ética CFP.

### PR #07 — Selo Ético CFP (Issue #06)
- **Descrição**: Inclusão de tag de conformidade com as normas do Conselho Federal de Psicologia.
- **Validação**: Revisão de copy e alinhamento visual com a foto da profissional.
- **Riscos / Limitações**: Nenhum.
- **Próximos Passos**: Barra de progresso de scroll.

### PR #08 — Barra de Progresso de Rolagem (Issue #07)
- **Descrição**: Adição de barra superior vinculada ao `useScroll` e `useSpring`.
- **Validação**: Teste de escala síncrona com o scroll vertical da página.
- **Riscos / Limitações**: Nenhum.
- **Próximos Passos**: Manutenção contínua e revisões futuras.
