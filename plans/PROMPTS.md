# PROMPTS — Cola Pessoal (OpenCode & GitHub Copilot)

Prompts curtos e diretos para usar no dia a dia dentro da pasta `lab-agentes`.

---

## 1. Executar a próxima tarefa (OpenCode)

```text
Leia AGENTS.md e execute apenas a próxima tarefa pendente [ ] em plans/TASKS.md.
Siga as regras de plans/TECHSPEC.md e plans/design-system.md.
Não altere nada fora do escopo dessa tarefa.
Ao finalizar, marque [x] em plans/TASKS.md e adicione uma linha resumida em CHANGELOG.md.
```

## 2. Ajuste visual pontual (GitHub Copilot Chat)

```text
Seguindo #plans/design-system.md e #plans/TECHSPEC.md, ajuste [descreva o elemento] em #styles.css para [descreva o resultado desejado]. Não crie classes desnecessárias nem use !important.
```

## 3. Revisão rápida de bug ou erro no console

```text
Analise #script.js e #index.html procurando a causa do erro: "[cole o erro do console]".
Explique o problema em poucas linhas e aplique apenas a correção mínima necessária.
```

## 4. Retomar o projeto depois de alguns dias

```text
Leia AGENTS.md, o topo de CHANGELOG.md e plans/TASKS.md.
Me dê um resumo de 3 linhas de onde paramos e qual é a próxima tarefa pendente.
```

## 5. Fechar uma entrega

```text
A alteração funcionou no navegador. Marque a tarefa como [x] em plans/TASKS.md e registre uma entrada curta no topo de CHANGELOG.md com a data de hoje, o que mudou e o motivo.
```