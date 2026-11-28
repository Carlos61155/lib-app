# Progresso de implementação

Design: [BIB-50 — Desbloquear usuário](https://www.figma.com/design/QX6dkM5YJlmM0VYMU3tzti/BIB-50---Desbloquear-usu%C3%A1rio?node-id=0-1)

## Telas e estados identificados no Figma

| Tela/estado | Status | Fonte de design | Observações |
| --- | --- | --- | --- |
| Busca de leitor bloqueado — estado inicial | em andamento | screenshot `1.png` | Formulário, validação básica, estado inicial, loading, erro de API e chamada a `searchBlockedReaders`; rota e navegação adicionadas. Conteúdo e hierarquia comparados com a referência; falta comparar a renderização do app. |
| Busca — erro de validação | em andamento | screenshots `2.png` e `3.png` | Critério ausente aparece no painel de resultados; nome curto e CPF incompleto mostram erros inline associados aos campos por `aria-describedby`. CPF é formatado durante a digitação sem perder a posição do cursor e normalizado ao buscar. Conteúdo e hierarquia foram comparados com os screenshots; falta comparar a renderização do app. |
| Leitores bloqueados encontrados | em andamento | screenshot `5.png` | Tabela com nome, tipo, matrícula, data do bloqueio e ação de seleção; tabela nomeada pelo título e cabeçalhos definidos para acessibilidade. Conteúdo e hierarquia comparados com a referência; falta comparar a renderização do app. |
| Busca sem resultados | em andamento | screenshot `4.png` | Estado vazio usa ícone de busca, título e orientação para revisar os critérios quando a API retorna lista vazia. Conteúdo e hierarquia comparados com a referência; falta comparar a renderização do app. |
| Leitor selecionado e detalhes do bloqueio | em andamento | screenshot `6.png` | Selecionar leitor abre os cards de identidade e bloqueio; motivo e total de atrasos informam que não são retornados pela API. A elegibilidade é verificada pelo backend ao confirmar. A hierarquia foi comparada com a referência; falta comparar com render do app. |
| Confirmação do desbloqueio | em andamento | screenshot `7.png` | Resumo, aviso e confirmação chamando a API existente `unlockReader`; indicador mostra etapas concluídas e atual, com círculos como na referência e estado ocupado durante a chamada. Falta comparar com render do app. |
| Leitor desbloqueado | em andamento | screenshot `8.png` | Estado de sucesso ligado ao retorno real de `unlockReader`, com dados do leitor, bibliotecário da sessão e datas do registro; região de sucesso identificada pelo título para tecnologia assistiva. Hierarquia comparada com a referência; falta comparar com render do app. |
| Falha ao gravar o desbloqueio | em andamento | screenshot `10.png` | Falha genérica exibe alerta, preserva leitor e resumo e oferece nova tentativa. Comparei o estado com a referência; falta comparar com render do app. |
| Recusa por empréstimo em atraso | em andamento | screenshot `9.png` | Erro `UNLOCK_READER_HAS_OVERDUE` abre estado de impedimento e mantém a etapa 2 ativa; tabela de empréstimos tem título associado e cabeçalhos semânticos. Sem dados de empréstimo, a UI informa a limitação sem inventar valores. Falta comparar com render do app. |

## Decisões de estilo

- Reutilizar Inter, componentes e escala de formulário já presentes no frontend.
- Preservar o azul e a hierarquia observados no Figma usando tokens/classes já empregados pelo app.
- Para a busca, usar `pageCardClass`, `pageFieldClass` e `pageLabelClass`, mantendo a escala tipográfica e a paleta da tela de busca de exemplares.
- Verificação atual: `npm run lint -- --no-cache` e `npx tsc --noEmit` passaram após instalar dependências via `npm ci`.
- Tipos do preload para busca/desbloqueio ainda não constam no ambiente TypeScript do renderer; a página declara o contrato frontend localmente conforme as APIs runtime existentes, sem alterar preload.
- Na lista de resultados, seguir as proporções e hierarquia do screenshot `5.png`, mantendo os tokens de fonte, botões e cores existentes no projeto.
- Na tela de detalhes, manter os cards de leitor e bloqueio em separado, status de bloqueio em vermelho e ação principal alinhada à direita, conforme screenshot `6.png`.
- Na confirmação, separar identidade e resumo, destacar o aviso azul claro e manter cancelar/confirmar no rodapé, conforme screenshot `7.png`.
- No sucesso, usar aviso verde e resumo do registro retornado pela API, com ação para iniciar o desbloqueio de outro leitor, conforme screenshot `8.png`.
- Na falha genérica, manter o leitor e o resumo no estado de confirmação e exibir banner de erro com tentativa novamente, conforme screenshot `10.png`.
- No impedimento, exibir orientação de regularização e a tabela de atrasos prevista em `9.png`; preservar placeholders explícitos até o backend retornar os dados reais.
