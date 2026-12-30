# AGENTS.md — Instruções para IA (OpenCode & GitHub Copilot)

## 1. Visão Geral do Projeto

Projeto `lab-agentes`: laboratório de interface web construído com tecnologias puras, focado em simplicidade, clareza e fácil manutenção.

## 2. Stack e Restrições (Regras de Ouro)

* **Permitido:** HTML5, CSS3 e JavaScript (ES6+) puros.
* **Proibido:** Não instalar pacotes (`npm`, `node_modules`), não usar frameworks (React, Vue, Tailwind via CDN, etc.) e não criar etapas de build.
* **Idioma:** Responda sempre em português (pt-BR). Mantenha comentários de código claros e objetivos em português.
* **Preservação:** Não altere arquivos fora do escopo da tarefa solicitada.
* **Ignorar:** Não leia nem altere `plans/PROMPTS_EXPLO.md` (rascunho/anotação pessoal do usuário).

## 3. Mapa de Documentação

Antes de propor ou alterar qualquer código, consulte os arquivos de apoio:

* `plans/PRD.md` — Objetivos, funcionalidades e escopo do produto.
* `plans/TECHSPEC.md` — Arquitetura, regras técnicas e estrutura de código.
* `plans/DESIGN-SYSTEM.md` — Cores, tipografia, espaçamentos e padrões visuais.
* `plans/TASKS.md` — Checklist sequencial de tarefas pendentes e concluídas.
* `CHANGELOG.md` — Histórico resumido das últimas alterações.

## 4. Estrutura de Arquivos

* `index.html` — Estrutura semântica da página inicial.
* `styles.css` — Estilização e layout responsivo.
* `script.js` — Lógica e interações do frontend.

## 5. Fluxo de Trabalho da IA

1. Leia `plans/TASKS.md` e execute **apenas uma tarefa por vez**, salvo se o usuário pedir explicitamente mais de uma.
2. Ao finalizar uma tarefa:
   * Marque-a como `[x]` em `plans/TASKS.md`.
   * Registre uma linha curta em `CHANGELOG.md` com a data, o que foi alterado e o motivo.
3. Em caso de dúvida sobre regra de negócio ou visual, pergunte antes de inventar uma solução.
4. Prefira alterações pequenas, limpas e fáceis de testar diretamente abrindo o `index.html` no navegador.
5. Sempre que concluir uma alteração em arquivos de código (`index.html`, `script.js`, `styles.css`), adicione uma linha resumindo o que mudou e o motivo em `CHANGELOG.md`.
