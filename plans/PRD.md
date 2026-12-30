# PRD — Product Requirements Document (lab-agentes)

## 1. Visão Geral

O **lab-agentes** é um projeto web de laboratório voltado para experimentar e validar o fluxo de desenvolvimento guiado por especificações (*Spec-Driven Development*) usando assistentes de IA (**OpenCode** e **GitHub Copilot**).

## 2. Problema que Resolve

Ao trabalhar com IA em projetos de código sem documentação estruturada, é comum perder contexto entre sessões, receber soluções fora do padrão do projeto ou repetir instruções a cada prompt. Este documento centraliza **o que** deve ser construído e **por quê**, evitando desvios de escopo.

## 3. Público-Alvo / Usuário Principal

* Desenvolvedor/usuário do laboratório que utiliza o `lab-agentes` para testar prompts, organização de arquivos `.md` e entregas incrementais com IA.

## 4. Objetivos Principais

* Manter uma interface web simples, funcional e fácil de testar abrindo o `index.html` diretamente no navegador.
* Validar alterações pequenas, previsíveis e documentadas via `plans/TASKS.md` e `CHANGELOG.md`.
* Garantir consistência visual seguindo `plans/DESIGN-SYSTEM.md`.

## 5. Funcionalidades (Escopo)

### Dentro do Escopo (MVP)

* \[ \] Estrutura semântica e responsiva em `index.html`.
* \[ \] Estilização consistente e organizada em `styles.css`, respeitando as definições do `DESIGN-SYSTEM.md`.
* \[ \] Interações e lógica no frontend com JavaScript puro em `script.js`.
* \[ \] Fluxo de atualização contínua da documentação (`TASKS.md` e `CHANGELOG.md`) ao concluir tarefas.

### Fora do Escopo

* Backend, banco de dados ou APIs externas.
* Autenticação de usuários ou controle de permissões.
* Uso de frameworks (React, Vue, Tailwind via CDN) ou ferramentas de build (`npm`, Webpack, Vite).

## 6. Critérios de Sucesso

* O projeto abre e funciona localmente sem erros no console do navegador.
* Qualquer nova sessão no OpenCode ou GitHub Copilot consegue entender o objetivo do projeto lendo apenas `AGENTS.md` e `plans/PRD.md`.
* As alterações seguem o padrão visual e técnico sem quebrar funcionalidades já existentes.