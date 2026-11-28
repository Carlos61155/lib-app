# Progresso de implementação

Design: [BIB-50 — Desbloquear usuário](https://www.figma.com/design/QX6dkM5YJlmM0VYMU3tzti/BIB-50---Desbloquear-usu%C3%A1rio?node-id=0-1)

## Telas e estados identificados no Figma

| Tela/estado | Status | Observações |
| --- | --- | --- |
| Busca de leitor bloqueado — estado inicial | em andamento | Frame raiz composto no canvas; contexto visual disponível via nós da página. |
| Busca — erro de validação | pendente | Identificado por nome no canvas. |
| Leitores bloqueados encontrados | pendente | Lista de resultados identificada no canvas. |
| Leitor selecionado e detalhes do bloqueio | pendente | Estado de revisão antes da confirmação. |
| Confirmação do desbloqueio | pendente | Modal identificado no canvas. |
| Leitor desbloqueado | pendente | Estado de sucesso identificado no canvas. |
| Falha ao gravar o desbloqueio | pendente | Estado de erro identificado no canvas. |
| Recusa por empréstimo em atraso | pendente | Estado de impedimento identificado no canvas. |

## Decisões de estilo

- Reutilizar Inter, componentes e escala de formulário já presentes no frontend.
- Preservar o azul e a hierarquia observados no Figma usando tokens/classes já empregados pelo app.
