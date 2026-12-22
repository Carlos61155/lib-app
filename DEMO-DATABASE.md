# Banco local de demonstração

O modo de demonstração usa `prisma/demo.db`, separado do banco configurado em `.env` e da base instalada em `userData`. O arquivo é ignorado pelo Git.

## Preparar e abrir

```sh
npm run db:demo:seed
npm run dev:demo
```

`db:demo:seed` recria exclusivamente `prisma/demo.db`, aplica as migrations atuais e popula os cenários. Rode novamente para restaurar os dados depois de alterações feitas na demonstração. `dev:demo` abre diretamente a área interna e ativa uma sessão local automática. O modo só está disponível em desenvolvimento e não é incluído como bypass na versão empacotada.

Os registros usam nomes e títulos plausíveis. O usuário de demonstração é **Marina Costa**; não é necessário informar credenciais ao abrir `dev:demo`. A conta e os dados existem apenas na base local de demonstração.

O seed cria bibliotecário, leitores, autores, gêneros, livros e exemplares chamando os serviços Electron usados pelos handlers IPC. Empréstimos, devoluções atrasadas, renovações, bloqueios manuais e entradas de fila também passam pelos serviços. Depois, o script ajusta diretamente somente datas e estados sem operação equivalente disponível: vencimentos relativos ao dia atual e autores/gêneros inativos. Ao final, consulta serviços e banco para conferir contagens, reserva, vencimentos e históricos esperados; falha se o cenário não fechar.

O conjunto inclui leitores estudantes e professores, um leitor bloqueado/inativo, autores e gêneros ativos/inativos, livros com múltiplos relacionamentos, exemplares disponíveis/em circulação e em várias condições, empréstimos em dia/atrasados/devolvidos, fila de espera com reserva e regras de alta demanda.

Para executar o fluxo normal, use `npm run dev`; ele continua apontando para `DATABASE_URL` em `.env` e exige autenticação normal.
