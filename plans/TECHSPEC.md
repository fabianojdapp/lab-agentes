# TECHSPEC — Especificação Técnica (lab-agentes)

## 1. Arquitetura

Aplicação frontend estática (*zero-build*), executada diretamente no navegador sem necessidade de servidor backend, compiladores ou gerenciadores de pacotes.

* **Estrutura:** HTML5 semântico (`index.html`)
* **Estilo:** CSS3 puro (`styles.css`), utilizando variáveis CSS (`:root`) alinhadas ao `plans/design-system.md`
* **Comportamento:** JavaScript ES6+ puro (`script.js`), carregado sem dependências externas

## 2. Estrutura de Diretórios

```text
lab-agentes/
├── AGENTS.md               <-- Regras de ouro para OpenCode e Copilot
├── CHANGELOG.md            <-- Diário curto do que mudou e por quê
├── index.html
├── styles.css
├── script.js
└── plans/
    ├── PRD.md              <-- Evolução do seu spec-geral.md
    ├── TECHSPEC.md         <-- Pode absorver o design-system.md + regras técnicas
    ├── design-system.md    <-- Opcional: manter separado se ficar muito grande
    ├── TASKS.md            <-- Lista de tarefas com [ ] e [x]
    └── PROMPTS.md          <-- Cola pessoal de prompts que funcionam bem
```

## 3. Padrões de Código

* **HTML (`index.html`):**
  * Usar tags semânticas (`header`, `main`, `section`, `footer`).
  * Manter `id` apenas para ganchos de JS ou âncoras; usar `class` para estilização.
  * Garantir `lang="pt-BR"` e atributos básicos de acessibilidade (`alt`, `aria-label` quando necessário).
* **CSS (`styles.css`):**
  * Centralizar cores, fontes e espaçamentos em variáveis CSS no `:root` conforme `plans/design-system.md`.
  * Evitar `!important` e estilos inline no HTML.
  * Priorizar Flexbox/Grid e responsividade simples (*mobile-first* ou media queries enxutas).
* **JavaScript (`script.js`):**
  * Usar `const` e `let` (nunca `var`).
  * Preferir funções pequenas e com responsabilidade única.
  * Validar existência de elementos no DOM antes de adicionar *event listeners*.
  * Não gerar erros ou warnings no console do navegador.

## 4. Restrições Técnicas

* Proibido adicionar bibliotecas externas via CDN ou `npm`.
* Proibido criar arquivos fora da estrutura definida sem aprovação prévia.
* Toda alteração deve poder ser testada abrindo `index.html` diretamente no navegador.

## 5. Critérios de Verificação (Manual)

1. Abrir `index.html` no navegador.
2. Verificar no DevTools (`F12` -> Console) se não há erros de JS ou recursos faltando.
3. Testar redimensionamento básico da janela (desktop e mobile).