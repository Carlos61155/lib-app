import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, CheckCircle2, LoaderCircle, RotateCw } from 'lucide-react'
import { BlockByDebtDialog } from '@/components/BlockByDebtDialog'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageDescriptionClass, pagePrimaryButtonClass, pageSecondaryButtonClass, pageTitleClass, pageWarningCardClass } from '@/lib/pageStyles'

type ReaderType = 'STUDENT' | 'PROFESSOR'
type UserDetails = Awaited<ReturnType<typeof window.authAPI.getUserDetails>>
const loanPageSize = 3

function formatDate(value: Date | string | null) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR').format(date)
}

function Detail({ label, value }: { label: string; value: string | null | undefined }) {
  return <div className="min-w-0"><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">{label}</dt><dd className="mt-1 break-words text-[12px] font-medium leading-[17px] text-[#19294c]">{value || 'Não informado'}</dd></div>
}

function getBlockLabel(source: UserDetails['blockSource'], reason: string | null) {
  if (source === 'OVERDUE') return 'bloqueado por atraso'
  if (source === 'MANUAL' && reason?.startsWith('Inadimplência: ')) return 'bloqueado por inadimplência'
  return 'bloqueado manualmente'
}

function getHistoryLabel(source: string, reason: string) {
  if (source === 'OVERDUE') return 'atraso'
  return reason.startsWith('Inadimplência: ') ? 'inadimplência' : 'manual'
}

export default function UserDetails() {
  const { readerType, readerId } = useParams<{ readerType: ReaderType; readerId: string }>()
  const navigate = useNavigate()
  const [details, setDetails] = useState<UserDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [loanPage, setLoanPage] = useState(1)
  const [blockDialogOpen, setBlockDialogOpen] = useState(false)
  const [blockSuccess, setBlockSuccess] = useState(false)

  const loadDetails = useCallback(async () => {
    if (!readerId || (readerType !== 'STUDENT' && readerType !== 'PROFESSOR')) {
      setError(true)
      setLoading(false)
      return
    }
    setLoading(true)
    setError(false)
    try {
      setDetails(await window.authAPI.getUserDetails({ readerId, readerType }))
    } catch {
      setDetails(null)
      setError(true)
    } finally {
      setLoading(false)
    }
  }, [readerId, readerType])

  useEffect(() => { void loadDetails() }, [loadDetails])

  const visibleLoans = useMemo(() => details?.loans.slice((loanPage - 1) * loanPageSize, loanPage * loanPageSize) ?? [], [details, loanPage])
  const loanPageCount = Math.ceil((details?.loans.length ?? 0) / loanPageSize)
  const blockHistory = useMemo(() => [...(details?.blockHistory ?? [])].reverse(), [details])
  const hasManualBlock = details?.status === 'BLOCKED' && details.blockSource === 'MANUAL'
  const overdueLoan = details?.overdueLoans[0]

  function handleBlockSuccess() {
    setBlockDialogOpen(false)
    setBlockSuccess(true)
    void loadDetails()
  }

  return <DashboardLayout><div className={pageContentClass}>
    <nav aria-label="Caminho da página" className="mb-4 flex flex-wrap items-center gap-2 text-[11px] text-[#718096]"><button type="button" onClick={() => navigate('/users/search')} className="hover:text-[#315bbd]">Usuários</button><span aria-hidden="true">›</span><button type="button" onClick={() => navigate('/users/search')} className="hover:text-[#315bbd]">Buscar usuário</button><span aria-hidden="true">›</span><span className="font-medium text-[#52627f]">{details?.name ?? 'Detalhes do usuário'}</span></nav>
    <header className="mb-4 flex flex-wrap items-start justify-between gap-4">
      <div><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Usuários</p><h1 className={`mt-1 ${pageTitleClass}`}>{details?.name ?? 'Detalhes do usuário'}</h1>{details && <p className={`mt-1 ${pageDescriptionClass}`}>{details.type === 'STUDENT' ? 'Aluno' : 'Professor'} · matrícula {details.registrationNumber}</p>}</div>
      <div className="flex flex-wrap gap-2"><button type="button" onClick={() => navigate('/users/search')} className={pageSecondaryButtonClass}><ArrowLeft aria-hidden="true" className="mr-2 size-3.5" />Voltar</button>{details && <button type="button" disabled={hasManualBlock} onClick={() => { setBlockSuccess(false); setBlockDialogOpen(true) }} className="inline-flex min-h-[38px] items-center justify-center rounded-[8px] border border-[#c43d4b] bg-white px-4 text-[11px] font-semibold text-[#b42331] transition hover:bg-[#fff5f5] disabled:cursor-not-allowed disabled:opacity-60">Bloquear por inadimplência</button>}</div>
    </header>
    {hasManualBlock && <p role="status" className="mb-3 text-[11px] font-medium text-[#9a5b00]">Já existe um bloqueio manual vigente.</p>}
    {blockSuccess && <div role="status" className="mb-3 flex items-start gap-2 rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-4 py-3 text-[11px] text-[#147449]"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0" /><div><p className="font-bold">Leitor bloqueado por inadimplência</p><p>Ele não poderá fazer novos empréstimos nem renovações.</p></div></div>}

    {loading ? <section role="status" aria-live="polite" className={`${pageCardClass} flex min-h-[260px] items-center justify-center gap-2 text-[12px] text-[#718096]`}><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Carregando detalhes do usuário...</section>
      : error || !details ? <section role="alert" className={`${pageCardClass} flex min-h-[260px] flex-col items-center justify-center border border-dashed border-[#c6cedb] px-5 py-8 text-center`}><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#fdebec] text-[#b42331]"><AlertCircle aria-hidden="true" className="size-5" /></span><h2 className="text-[14px] font-bold text-[#19294c]">Não foi possível exibir os detalhes do usuário</h2><p className="mt-1 max-w-[480px] text-[11px] leading-4 text-[#718096]">Algo deu errado ao acessar os dados deste leitor. Nenhuma informação foi alterada. Tente novamente ou volte à busca.</p><div className="mt-4 flex flex-wrap justify-center gap-2"><button type="button" onClick={() => navigate('/users/search')} className={pageSecondaryButtonClass}>Voltar à busca</button><button type="button" onClick={() => void loadDetails()} className={pagePrimaryButtonClass}><RotateCw aria-hidden="true" className="mr-2 size-3.5" />Tentar novamente</button></div></section>
      : <>
        <section aria-label="Resumo do leitor" className="mb-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px]">
          <article className={`${pageCardClass} flex items-center justify-between gap-4`}><div><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#718096]">Situação do leitor</p><span className={`mt-2 inline-flex rounded-full px-4 py-1.5 text-[11px] font-semibold ${details.status === 'ACTIVE' ? 'bg-[#e5f5ee] text-[#16804d]' : details.blockSource === 'MANUAL' ? 'bg-[#eef3ff] text-[#315bbd]' : 'bg-[#fdebec] text-[#b42331]'}`}>{details.status === 'ACTIVE' ? 'ativo' : getBlockLabel(details.blockSource, details.blockReason)}</span></div><div className="text-right"><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#718096]">Empréstimos em andamento</p><p className="mt-1 text-[20px] font-bold leading-6 text-[#19294c]">{details.ongoingLoanCount} de {details.maxSimultaneousLoans}</p><p className="mt-1 text-[10px] text-[#718096]">Limite do tipo {details.type === 'STUDENT' ? 'aluno' : 'professor'}</p></div></article>
          <article className={`${pageCardClass} flex flex-col justify-center`}><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#718096]">Situação para empréstimo</p><p className="mt-2 text-[12px] font-semibold text-[#19294c]">{details.status === 'BLOCKED' ? 'Não pode fazer empréstimos' : 'Pode fazer empréstimos'}</p></article>
        </section>

        {details.status === 'BLOCKED' && <section aria-labelledby="current-block-heading" className={`${pageWarningCardClass} mb-3 border border-[#f1c4c8]`}><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="current-block-heading" className="text-[13px] font-bold text-[#b42331]">Bloqueio atual</h2>{overdueLoan && <span className="rounded-full bg-[#fdebec] px-3 py-1 text-[10px] font-semibold text-[#b42331]">em atraso · {Math.max(1, Math.floor((Date.now() - new Date(overdueLoan.dueDate).getTime()) / 86_400_000))} dias</span>}</div><dl className="grid gap-3 sm:grid-cols-3"><Detail label="Motivo" value={details.blockReason} /><Detail label="Início do bloqueio" value={formatDate(details.blockedAt)} /><Detail label="Empréstimo que originou" value={overdueLoan ? `${overdueLoan.copy.book.title} · ${overdueLoan.copy.inventoryCode}` : details.blockSource === 'OVERDUE' ? 'Atraso na devolução' : 'Bloqueio manual'} /><Detail label="Previsão de devolução" value={overdueLoan ? formatDate(overdueLoan.dueDate) : null} /></dl></section>}

        <section aria-labelledby="user-registration-heading" className={`${pageCardClass} mb-3`}><h2 id="user-registration-heading" className="mb-4 text-[14px] font-bold text-[#19294c]">Dados cadastrais</h2>{/* TODO(backend): telefone e turma não são retornados pelo contrato user:details. */}<dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4"><Detail label="Nome completo" value={details.name} /><Detail label="Tipo" value={details.type === 'STUDENT' ? 'aluno' : 'professor'} /><Detail label="Matrícula" value={details.registrationNumber} /><Detail label="CPF" value={details.cpf} /><Detail label="E-mail" value={details.email} /><Detail label={details.type === 'STUDENT' ? 'Curso' : 'Departamento'} value={details.additionalInfo} /></dl></section>

        <section aria-labelledby="ongoing-loans-heading" className={`${pageCardClass} mb-3`}><h2 id="ongoing-loans-heading" className="mb-3 text-[14px] font-bold text-[#19294c]">Empréstimos em andamento</h2>{details.loans.length ? <><div className="overflow-x-auto"><table aria-labelledby="ongoing-loans-heading" className="w-full min-w-[680px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2.5">Livro</th><th scope="col" className="px-3 py-2.5">Tombo</th><th scope="col" className="px-3 py-2.5">Empréstimo</th><th scope="col" className="px-3 py-2.5">Previsão de devolução</th><th scope="col" className="px-3 py-2.5">Situação</th><th scope="col" className="px-3 py-2.5">Renovações</th></tr></thead><tbody>{visibleLoans.map(loan => { const overdueDays = Math.max(0, Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(loan.dueDate).setHours(0, 0, 0, 0)) / 86_400_000)); return <tr key={loan.id} className="border-b border-[#e6e9ef] last:border-0"><td className="px-3 py-3 font-semibold text-[#19294c]">{loan.copy.book.title}</td><td className="px-3 py-3">{loan.copy.inventoryCode}</td><td className="px-3 py-3">{formatDate(loan.loanDate)}</td><td className="px-3 py-3">{formatDate(loan.dueDate)}</td><td className="px-3 py-3"><span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${overdueDays ? 'bg-[#fdebec] text-[#b42331]' : 'bg-[#e5f5ee] text-[#16804d]'}`}>{overdueDays ? `em atraso · ${overdueDays} ${overdueDays === 1 ? 'dia' : 'dias'}` : 'no prazo'}</span></td><td className="px-3 py-3">{loan.renewalCount}</td></tr> })}</tbody></table></div>{loanPageCount > 1 && <nav aria-label="Paginação dos empréstimos" className="mt-3 flex items-center justify-between gap-2"><p className="text-[10px] text-[#718096]">Exibindo {(loanPage - 1) * loanPageSize + 1}–{Math.min(loanPage * loanPageSize, details.loans.length)} de {details.loans.length}</p><div className="flex gap-1"><button type="button" disabled={loanPage === 1} onClick={() => setLoanPage(current => current - 1)} aria-label="Página anterior dos empréstimos" className={`${pageSecondaryButtonClass} min-h-[32px] px-2 disabled:opacity-50`}>‹</button>{Array.from({ length: loanPageCount }, (_, index) => index + 1).map(number => <button key={number} type="button" aria-current={loanPage === number ? 'page' : undefined} onClick={() => setLoanPage(number)} className={`${loanPage === number ? 'bg-[#315bbd] text-white' : 'border border-[#c6cedb] bg-white text-[#19294c] hover:bg-[#f7f9fc]'} size-8 rounded-[6px] text-[11px] font-semibold`}>{number}</button>)}<button type="button" disabled={loanPage === loanPageCount} onClick={() => setLoanPage(current => current + 1)} aria-label="Próxima página dos empréstimos" className={`${pageSecondaryButtonClass} min-h-[32px] px-2 disabled:opacity-50`}>›</button></div></nav>}</> : <p className="py-3 text-[11px] text-[#718096]">Este leitor não possui empréstimos em andamento.</p>}</section>

        <section aria-labelledby="block-history-heading" className={pageCardClass}><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="block-history-heading" className="text-[14px] font-bold text-[#19294c]">Histórico de bloqueios</h2>{blockHistory.length > 1 && <span className="text-[10px] text-[#718096]">Do mais recente ao mais antigo</span>}</div>{blockHistory.length ? <div className="overflow-x-auto"><table aria-labelledby="block-history-heading" className="w-full min-w-[680px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2.5">Início</th><th scope="col" className="px-3 py-2.5">Fim</th><th scope="col" className="px-3 py-2.5">Tipo</th><th scope="col" className="px-3 py-2.5">Desbloqueado por</th><th scope="col" className="px-3 py-2.5">Empréstimo de origem / motivo</th></tr></thead><tbody>{blockHistory.map(block => { const sourceLoan = block.sourceLoans[0]; return <tr key={`${block.source}-${block.blockedAt}`} className="border-b border-[#e6e9ef] last:border-0"><td className="px-3 py-3">{formatDate(block.blockedAt)}</td><td className="px-3 py-3">{block.unlockedAt ? formatDate(block.unlockedAt) : 'em vigor'}</td><td className="px-3 py-3"><span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${block.source === 'OVERDUE' ? 'bg-[#fdebec] text-[#b42331]' : 'bg-[#eef3ff] text-[#315bbd]'}`}>{getHistoryLabel(block.source, block.reason)}</span></td><td className="px-3 py-3">{block.unlockedBy ?? '—'}</td><td className="px-3 py-3">{sourceLoan ? `${sourceLoan.copy.book.title} · ${sourceLoan.copy.inventoryCode}` : block.reason}</td></tr> })}</tbody></table></div> : <p className="py-3 text-[11px] text-[#718096]">Nenhum bloqueio registrado para esse leitor.</p>}</section>
      </>}
    {blockDialogOpen && details && <BlockByDebtDialog reader={{ id: details.id, name: details.name, type: details.type, registrationNumber: details.registrationNumber }} onClose={() => setBlockDialogOpen(false)} onSuccess={handleBlockSuccess} />}
  </div></DashboardLayout>
}
