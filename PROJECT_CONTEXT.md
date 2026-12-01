# PROJECT CONTEXT & ENGINEERING GOVERNANCE

> **Importante para Agentes e Desenvolvedores**: Este documento estabelece o padrão obrigatório de governança de engenharia, esteira de qualidade, arquitetura e controle de Issues/Pull Requests para o projeto da Landing Page de Psicologia Clínica (Dra. Helena Vasconcelos).

---

## 🏗️ 1. Diretrizes de Arquitetura & Boas Práticas

- **Evitar Overengineering**: Manter a simplicidade robusta, escolhendo soluções diretas em vez de abstrações desnecessárias.
- **Evitar Bottlenecks**: Projetar componentes e carregamentos otimizados para evitar gargalos de performance e renderização.
- **Componentização Precoce**: Modularizar elementos visuais desde o início em componentes reutilizáveis localizados em `src/components/`.
- **DRY com Critério**: Evitar repetição de código sem cair na armadilha de abstrações prematuras ou acoplamento excessivo.
- **Reutilização de Componentes**: Nunca reconstruir do zero componentes ou utilitários que já existam na base de código ou em bibliotecas aprovadas (`lucide-react`, `framer-motion`, etc.).

---

## 🛡️ 2. Esteira de Qualidade & CI/CD (Quality Pipeline)

Nenhum código entra na branch principal sem passar obrigatoriamente pela esteira de qualidade automatizada:

### A. Qualidade e Lint de Código
- **Biome / ESLint / TypeScript**: Verificação estática rigorosa de tipos, formatação e padrões de código (`npm run lint` / `tsc --noEmit`).
- **Commitlint**: Padrão estrito de mensagens de commit (Conventional Commits).
- **Knip / Arch-contract / Stryker**: Auditoria periódica de dependências não utilizadas, contratos arquiteturais e testes demutantes (*mutation testing*).

### B. Testes Automatizados
- **Testes Unitários & Integração**: Validação de funções utilitárias e estados lógicos da aplicação.
- **Testes End-to-End (E2E) / Playwright**: Simulação de fluxos críticos do usuário (navegação, abertura de modal de agendamento e redirecionamento para o WhatsApp).
- **Cobertura de Código (Codecov)**: Monitoramento de cobertura de testes.

### C. Observabilidade & Telemetria
- **Sentry / OpenTelemetry / Datadog / New Relic**: Rastreamento de erros em tempo de execução, métricas de performance e monitoramento de disponibilidade em produção.

### D. Segurança & Operação
- **Rate Limit**: Proteção contra requisições excessivas em rotas de API.
- **Revisão de Segurança & Performance Budget**: Auditoria de pacotes e limites estritos de tamanho de bundle e tempo de carregamento.
- **Separação Backend / Frontend**: Arquitetura limpa desacoplando a camada de interface da API.
- **Conformidade Legal**: Termos de Uso e Política de Privacidade alinhados às normas do CFP e LGPD.

---

## 🗂️ 3. Governança de Issues & Pull Requests

1. **Gestão de Issues no GitHub**:
   - Classificação obrigatória: 🛠️ **Correção**, 📈 **Melhoria** ou ✨ **Nova função**.
2. **Padrão Obrigatório de Pull Requests**:
   - **Issue Relacionada**: Menção explícita à Issue.
   - **O que mudou**: Explicação clara das alterações.
   - **Como foi validado**: Testes e checagens executadas na esteira.
   - **Riscos, Limitações e Próximos Passos**: Análise de impacto e evoluções futuras.

---

## 📋 4. Histórico de Issues & Pull Requests Catalogados

- **Issue #01 (Nova função)**: Estruturação Inicial da Landing Page (PR #01)
- **Issue #02 (Nova função)**: Simulador Interativo de Pré-Agendamento / WhatsApp (PR #02)
- **Issue #03 (Nova função)**: Carrossel Minimalista de Depoimentos Anônimos (PR #05)
- **Issue #04 (Melhoria)**: Refinamento Estético Editorial Museum-Grade (PR #03)
- **Issue #05 (Melhoria)**: Animações de Scroll Reveal com Framer Motion (PR #06)
- **Issue #06 (Melhoria)**: Selo Ético e Sigiloso Conforme Normas do CFP (PR #07)
- **Issue #07 (Melhoria)**: Barra de Progresso de Rolagem Superior (PR #08)
- **Issue #08 (Nova função)**: Implementação Oficial da Esteira de Qualidade e Governança CI/CD (PR #09)
