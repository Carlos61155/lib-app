# Progresso de implementação — BIB-51 Emprestar exemplar

| Tela | Fonte | Status |
| --- | --- | --- |
| Buscar leitor — inicial, validação, vazio e resultados (screenshots 1–5) | screenshot | concluída |
| Leitor selecionado e verificação do exemplar, incluindo impedimentos (screenshots 6, 9–12) | screenshot | concluída |
| Confirmação e sucesso do empréstimo (screenshots 7–8) | screenshot | concluída |
| Buscar Usuários (filtros, resultados, validação e vazio; screenshots 1–5) | screenshot | concluída |

## Decisões de estilo

- Reutilizar `DashboardLayout`, Inter, classes de formulário e tokens de `pageStyles`.
- Manter o azul IFCE, cartões brancos, fundos cinza claros e badges semânticos de situação.
- Usar etapas com círculos de progresso e campos responsivos em colunas, conforme screenshots.
- Operações de empréstimo usam dados de demonstração até existir API no preload; detalhes em `BLOCKERS.md`.
- Na busca de usuários, reutilizar `pageContentClass`, `pageCardClass` e os controles de `pageStyles`; exibir status ativo/bloqueado com badges verde/vermelho e datas em pt-BR.
