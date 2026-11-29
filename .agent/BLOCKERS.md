# Bloqueios e dependências

- O Figma MCP atingiu o limite de chamadas do plano Starter durante o acesso ao arquivo BIB-51. Foram usados os screenshots em `src/utils/emprestar/` como fallback de design, conforme instruções.
- A API disponível em `window.authAPI` não oferece busca de leitores para empréstimo, consulta de elegibilidade, verificação de exemplar para empréstimo nem registro da operação. A tela BIB-51 usa mocks locais marcados com `TODO(backend)`; implementar as operações no backend/preload é necessário para produção.
- `npm run build` compilou renderer e processo Electron, mas o `electron-builder` não concluiu o rebuild de `better-sqlite3`: o sandbox bloqueou escrita em `/home/marcosv/.npm` (`EROFS`). A repetição fora do sandbox foi interrompida; o build completo permanece pendente.
- O Figma MCP atingiu o limite de chamadas do plano Starter na implementação anterior de BIB-50. Os screenshots em `src/utils/desbloquear/` foram usados como fallback. A comparação com screenshot renderizado permaneceu pendente.
- A inicialização anterior do Electron reportou `CPF_FORMAT_INVALID` em `AuthService.provisionInitialLibrarian` durante a inicialização do SQLite. Backend/main process estão fora do escopo.
- BIB-50: a API de preload `searchBlockedReaders` não retorna motivo do bloqueio nem resumo dos atrasos atuais; `unlockReader` não retorna a lista de empréstimos em atraso necessária para reproduzir totalmente os screenshots 6 e 9.
- Figma MCP atingiu o limite do plano Starter ao consultar metadata da tela Buscar Usuários; usados os screenshots locais `src/utils/buscar/1.png` a `5.png` como referência.
