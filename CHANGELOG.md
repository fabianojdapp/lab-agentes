# CHANGELOG — lab-agentes

Registro resumido das alterações realizadas no projeto (mais recente no topo).

## \[0.1.10\] - 2026-12-30 — `plans/PRD.md`: itens do MVP marcados como concluídos; motivo: alinhar o PRD às Fases 1–3 já finalizadas em `plans/TASKS.md`.

## \[0.1.9\] - 2026-12-30 — `index.html` e `styles.css`: botão "Vamos conversar" removido do cabeçalho (duplicava o destino `#contato`) e o link "Contato" do menu passou a usar o estilo de botão do antigo CTA (fundo escuro), com espaçamento no desktop; motivo: eliminar redundância mantendo o destaque visual.

## \[0.1.8\] - 2026-12-30 — Fase 3 concluída: responsividade validada de 280 a 1440 px (sem overflow horizontal) e acessibilidade conferida (contraste AA, sem formulários e foco visível por teclado); `index.html`: botão do menu móvel movido para antes da navegação no DOM para o Tab alcançar os links ao abrir o menu; ciclo inicial encerrado com as Fases 1–3 completas em `plans/TASKS.md`.

## \[0.1.7\] - 2026-12-30 — `sobre.html` removido e referências retiradas da documentação; motivo: manter o projeto em página única (one-page) com navegação por âncoras.

## \[0.1.6\] - 2026-12-30

### Adicionado

* `sobre.html`: página secundária criada com biografia ampliada, marcos da transição de carreira, estudos, habilidades e objetivo profissional, reutilizando `styles.css` e `script.js`; primeira tarefa da Fase 4 marcada como concluída em `plans/TASKS.md`.

## \[0.1.5\] - 2026-12-30 — `index.html`, `styles.css` e `script.js`: todas as ocorrências de "Joãozinho da Silva" substituídas por "João J Silva".

## \[0.1.4\] - 2026-12-30

### Alterado

* `script.js`: revisão de código ES6+ com funções nomeadas e separadas (`initMobileMenu`, `initHeaderScroll`, `initFooterYear`), constantes para rótulos/limite de rolagem e validação de alvos de evento; comportamento preservado e tarefa marcada como concluída em `plans/TASKS.md`.

## \[0.1.3\] - 2026-12-30

### Alterado

* `styles.css`: melhorias de UI/UX validadas no navegador e variáveis `:root` conferidas com o `plans/design-system.md` (paleta, tipografia, espaçamento 8/16px, raio 4px e sombra de botões); tarefa marcada como concluída em `plans/TASKS.md`.

## \[0.1.2\] - 2026-12-29

### Alterado

* `styles.css`: melhorias de UI/UX com variáveis do design system — alvos de toque de 44px, feedback de hover/pressão no menu e nos cards, dropdown mobile rolável e com entrada suave, pausa da faixa ao passar o mouse, scrollbar fina na janela de código e `color-scheme: light` (sem `!important` novo).

## \[0.1.1\] - 2026-12-29

### Corrigido

* `index.html`: revisão de semântica HTML5, `lang="pt-BR"` e ausência de estilos inline; `&` da URL do Google Fonts escapado como `&amp;` para manter a marcação válida.

## \[0.1.0\] - 2026-12-29

### Adicionado

* Estrutura inicial de documentação para desenvolvimento guiado por especificações (`AGENTS.md`, `CHANGELOG.md` e pasta `plans/`).
* Base inicial da interface web (`index.html`, `styles.css`, `script.js`).

### Alterado

* Nenhuma alteração funcional registrada ainda.

### Corrigido

* Nenhuma correção registrada ainda.

---

<!-- Modelo para novas entradas:

## \[x.y.z\] - AAAA-MM-DD

### Adicionado / Alterado / Corrigido

* Descrição curta do que mudou e o motivo. -->