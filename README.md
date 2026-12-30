# lab-agentes

Projeto web de laboratório para praticar e validar o fluxo de **Desenvolvimento Guiado por Especificações** (*Spec-Driven Development*) utilizando assistentes de IA (**OpenCode** e **GitHub Copilot**).

## 🎯 Objetivo

Manter uma interface web de página única (one-page) simples, responsiva e fácil de testar localmente no navegador, usando arquivos Markdown estruturados para dar contexto persistente e previsibilidade ao trabalho com agentes de IA.

## 🛠️ Tecnologias Utilizadas

* **HTML5** (estrutura semântica com navegação por âncoras)
* **CSS3** (layout responsivo e variáveis de design)
* **JavaScript (ES6+)** puro

> Sem frameworks, bibliotecas externas ou etapas de build (`npm`/`node_modules`).

## 📂 Estrutura do Projeto

```text
lab-agentes/
├── AGENTS.md                  # Regras e mapa de contexto para OpenCode e Copilot
├── CHANGELOG.md               # Histórico resumido das alterações
├── README.md                  # Apresentação do projeto
├── .gitignore                 # Arquivos ignorados pelo Git
├── index.html                 # Página principal (one-page)
├── styles.css                 # Estilização e responsividade
├── script.js                  # Lógica e interações do frontend
└── plans/
    ├── PRD.md                 # Requisitos e escopo do produto
    ├── TECHSPEC.md            # Especificação técnica e arquitetura
    ├── DESIGN-SYSTEM.md       # Cores, tipografia, espaçamentos e padrões visuais
    ├── TASKS.md               # Checklist sequencial de tarefas ([ ] / [x])
    └── PROMPTS.md             # Prompts úteis para o fluxo com IA
