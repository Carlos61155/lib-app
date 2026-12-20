import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, LoaderCircle, RotateCw, X } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageDescriptionClass, pagePrimaryButtonClass, pageSecondaryButtonClass, pageTitleClass } from '@/lib/pageStyles'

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

export default function UserDetails() {
  const { readerType, readerId } = useParams<{ readerType: ReaderType; readerId: string }>()
  const navigate = useNavigate()
  const [details, setDetails] = useState<UserDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [loanPage, setLoanPage] = useState(1)
  const [blockDialog, setBlockDialog] = useState<'form' | 'confirm' | null>(null)
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{ amount?: string; reason?: string }>({})
  const [blockSubmitting, setBlockSubmitting] = useState(false)
  const [blockError, setBlockError] = useState('')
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

  function validateBlockForm() {
    const amountInCents = Number(amount.replace(/\D/g, ''))
    const nextErrors = {
      ...(amountInCents > 0 ? {} : { amount: 'Informe um valor maior que zero.' }),
      ...(/[\p{L}\p{N}]/u.test(reason) ? {} : { reason: 'O motivo não pode conter apenas espaços ou símbolos.' }),
    }
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    setBlockDialog('confirm')
  }

  function closeBlockDialog() {
    setBlockDialog(null)
    setAmount('')
    setReason('')
    setFieldErrors({})
    setBlockError('')
  }

  const formattedAmount = (Number(amount.replace(/\D/g, '')) / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  async function confirmBlock() {
    if (!details || blockSubmitting) return
    setBlockSubmitting(true)
    setBlockError('')
    try {
      await window.authAPI.blockReader({
        readerId: details.id,
        readerType: details.type,
        reason: reason.trim(),
      })
      setBlockSuccess(true)
      closeBlockDialog()
      await loadDetails()
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause)
      setBlockError(message.includes('READER_ALREADY_BLOCKED')
        ? 'Já existe um bloqueio ativo para este leitor. O backend não permite registrar outro bloqueio até que o atual seja encerrado.'
        : 'Não foi possível bloquear o leitor. A situação continua inalterada e nenhum dado foi gravado. Tente novamente em instantes.')
      if (message.includes('READER_ALREADY_BLOCKED')) await loadDetails()
    } finally {
      setBlockSubmitting(false)
    }
  }

  return <DashboardLayout><div className={pageContentClass}>
    <nav aria-label="Caminho da página" className="mb-4 flex flex-wrap items-center gap-2 text-[11px] text-[#718096]"><button type="button" onClick={() => navigate('/users/search')} className="hover:text-[#315bbd]">Usuários</button><span aria-hidden="true">›</span><button type="button" onClick={() => navigate('/users/search')} className="hover:text-[#315bbd]">Buscar usuário</button><span aria-hidden="true">›</span><span className="font-medium text-[#52627f]">{details?.name ?? 'Detalhes do usuário'}</span></nav>
    <header className="mb-4 flex flex-wrap items-start justify-between gap-4">
      <div><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Usuários</p><h1 className={`mt-1 ${pageTitleClass}`}>{details?.name ?? 'Detalhes do usuário'}</h1>{details && <p className={`mt-1 ${pageDescriptionClass}`}>{details.type === 'STUDENT' ? 'Aluno' : 'Professor'} · matrícula {details.registrationNumber}</p>}</div>
      <div className="flex flex-wrap gap-2"><button type="button" onClick={() => navigate('/users/search')} className={pageSecondaryButtonClass}><ArrowLeft aria-hidden="true" className="mr-2 size-3.5" />Voltar</button>{details && <button type="button" disabled={details.status === 'BLOCKED' && details.blockSource === 'MANUAL'} onClick={() => setBlockDialog('form')} className={`${pageSecondaryButtonClass} border-[#c43d4b] text-[#b42331] hover:bg-[#fff5f5] disabled:cursor-not-allowed disabled:opacity-50`}>Bloquear por inadimplência</button>}</div>
    </header>
    {blockSuccess && <div role="status" className="mb-3 rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-4 py-3 text-[12px] font-semibold text-[#147449]">Leitor bloqueado por inadimplência. Ele não pode fazer novos empréstimos nem renovações.</div>}

    {loading ? <section role="status" aria-live="polite" className={`${pageCardClass} flex min-h-[260px] items-center justify-center gap-2 text-[12px] text-[#718096]`}><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Carregando detalhes do usuário...</section>
      : error || !details ? <section role="alert" className={`${pageCardClass} flex min-h-[260px] flex-col items-center justify-center border border-dashed border-[#c6cedb] px-5 py-8 text-center`}><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#fdebec] text-[#b42331]"><AlertCircle aria-hidden="true" className="size-5" /></span><h2 className="text-[14px] font-bold text-[#19294c]">Não foi possível exibir os detalhes do usuário</h2><p className="mt-1 max-w-[480px] text-[11px] leading-4 text-[#718096]">Algo deu errado ao acessar os dados deste leitor. Nenhuma informação foi alterada. Tente novamente ou volte à busca.</p><div className="mt-4 flex flex-wrap justify-center gap-2"><button type="button" onClick={() => navigate('/users/search')} className={pageSecondaryButtonClass}>Voltar à busca</button><button type="button" onClick={() => void loadDetails()} className={pagePrimaryButtonClass}><RotateCw aria-hidden="true" className="mr-2 size-3.5" />Tentar novamente</button></div></section>
      : <>
        <section aria-label="Resumo do leitor" className="mb-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_190px]">
          <article className={`${pageCardClass} flex items-center justify-between gap-4`}><div><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#718096]">Situação do leitor</p><span className={`mt-2 inline-flex rounded-full px-4 py-1.5 text-[11px] font-semibold ${details.status === 'ACTIVE' ? 'bg-[#e5f5ee] text-[#16804d]' : details.blockSource === 'MANUAL' ? 'bg-[#eee5ff] text-[#7041b8]' : 'bg-[#fdebec] text-[#b42331]'}`}>{details.status === 'ACTIVE' ? 'ativo' : details.blockSource === 'MANUAL' ? 'bloqueado por inadimplência' : 'bloqueado por atraso'}</span>{details.status === 'BLOCKED' && details.blockSource === 'MANUAL' && <p className="mt-2 text-[10px] text-[#a76000]">Já existe um bloqueio por inadimplência vigente.</p>}</div><div className="text-right"><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#718096]">Empréstimos em andamento</p><p className="mt-1 text-[20px] font-bold leading-6 text-[#19294c]">{details.ongoingLoanCount} de {details.maxSimultaneousLoans}</p><p className="mt-1 text-[10px] text-[#718096]">Limite do tipo {details.type === 'STUDENT' ? 'aluno' : 'professor'}</p></div></article>
          <article className={`${pageCardClass} flex flex-col justify-center`}><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#718096]">Situação para empréstimo</p><p className="mt-2 text-[12px] font-semibold text-[#19294c]">{details.status === 'BLOCKED' ? 'Não pode fazer empréstimos' : 'Pode fazer empréstimos'}</p></article>
        </section>
        <section aria-labelledby="user-registration-heading" className={`${pageCardClass} mb-3`}><h2 id="user-registration-heading" className="mb-4 text-[14px] font-bold text-[#19294c]">Dados cadastrais</h2><dl className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4"><Detail label="Nome completo" value={details.name} /><Detail label="Tipo" value={details.type === 'STUDENT' ? 'aluno' : 'professor'} /><Detail label="Matrícula" value={details.registrationNumber} /><Detail label="CPF" value={details.cpf} /><Detail label="E-mail" value={details.email} /><Detail label={details.type === 'STUDENT' ? 'Curso' : 'Departamento'} value={details.additionalInfo} /></dl></section>
        <section aria-labelledby="ongoing-loans-heading" className={`${pageCardClass} mb-3`}><h2 id="ongoing-loans-heading" className="mb-3 text-[14px] font-bold text-[#19294c]">Empréstimos em andamento</h2>{details.loans.length ? <><div className="overflow-x-auto"><table aria-labelledby="ongoing-loans-heading" className="w-full min-w-[680px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2.5">Livro</th><th scope="col" className="px-3 py-2.5">Tombo</th><th scope="col" className="px-3 py-2.5">Empréstimo</th><th scope="col" className="px-3 py-2.5">Previsão de devolução</th><th scope="col" className="px-3 py-2.5">Situação</th><th scope="col" className="px-3 py-2.5">Renovações</th></tr></thead><tbody>{visibleLoans.map((loan) => { const overdueDays = Math.max(0, Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(loan.dueDate).setHours(0, 0, 0, 0)) / 86_400_000)); return <tr key={loan.id} className="border-b border-[#e6e9ef] last:border-0"><td className="px-3 py-3 font-semibold text-[#19294c]">{loan.copy.book.title}</td><td className="px-3 py-3">{loan.copy.inventoryCode}</td><td className="px-3 py-3">{formatDate(loan.loanDate)}</td><td className="px-3 py-3">{formatDate(loan.dueDate)}</td><td className="px-3 py-3"><span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${overdueDays ? 'bg-[#fdebec] text-[#b42331]' : 'bg-[#e5f5ee] text-[#16804d]'}`}>{overdueDays ? `em atraso · ${overdueDays} ${overdueDays === 1 ? 'dia' : 'dias'}` : 'no prazo'}</span></td><td className="px-3 py-3">{loan.renewalCount}</td></tr> })}</tbody></table></div>{loanPageCount > 1 && <nav aria-label="Paginação dos empréstimos" className="mt-3 flex items-center justify-between gap-2"><p className="text-[10px] text-[#718096]">Exibindo {(loanPage - 1) * loanPageSize + 1}–{Math.min(loanPage * loanPageSize, details.loans.length)} de {details.loans.length}</p><div className="flex gap-1"><button type="button" disabled={loanPage === 1} onClick={() => setLoanPage((current) => current - 1)} aria-label="Página anterior dos empréstimos" className={`${pageSecondaryButtonClass} min-h-[32px] px-2 disabled:opacity-50`}>‹</button>{Array.from({ length: loanPageCount }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={loanPage === number ? 'page' : undefined} onClick={() => setLoanPage(number)} className={`${loanPage === number ? 'bg-[#315bbd] text-white' : 'border border-[#c6cedb] bg-white text-[#19294c] hover:bg-[#f7f9fc]'} size-8 rounded-[6px] text-[11px] font-semibold`}>{number}</button>)}<button type="button" disabled={loanPage === loanPageCount} onClick={() => setLoanPage((current) => current + 1)} aria-label="Próxima página dos empréstimos" className={`${pageSecondaryButtonClass} min-h-[32px] px-2 disabled:opacity-50`}>›</button></div></nav>}</> : <p className="py-3 text-[11px] text-[#718096]">Este leitor não possui empréstimos em andamento.</p>}</section>
        <section aria-labelledby="block-history-heading" className={pageCardClass}><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="block-history-heading" className="text-[14px] font-bold text-[#19294c]">Histórico de bloqueios</h2>{blockHistory.length > 1 && <span className="text-[10px] text-[#718096]">Do mais recente ao mais antigo</span>}</div>{blockHistory.length ? <div className="overflow-x-auto"><table aria-labelledby="block-history-heading" className="w-full min-w-[680px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2.5">Início</th><th scope="col" className="px-3 py-2.5">Fim</th><th scope="col" className="px-3 py-2.5">Tipo</th><th scope="col" className="px-3 py-2.5">Desbloqueado por</th><th scope="col" className="px-3 py-2.5">Empréstimo de origem</th></tr></thead><tbody>{blockHistory.map((block) => { const sourceLoan = block.sourceLoans[0]; return <tr key={`${block.blockedAt}`} className="border-b border-[#e6e9ef] last:border-0"><td className="px-3 py-3">{formatDate(block.blockedAt)}</td><td className="px-3 py-3">{block.unlockedAt ? formatDate(block.unlockedAt) : 'em vigor'}</td><td className="px-3 py-3"><span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${block.source === 'MANUAL' ? 'bg-[#eee5ff] text-[#7041b8]' : 'bg-[#fdebec] text-[#b42331]'}`}>{block.source === 'MANUAL' ? 'inadimplência' : 'atraso'}</span>{block.reason && <p className="mt-1 max-w-[220px] whitespace-normal text-[10px] leading-4 text-[#718096]">{block.reason}</p>}</td><td className="px-3 py-3">{block.unlockedBy ?? '—'}</td><td className="px-3 py-3">{sourceLoan ? `${sourceLoan.copy.book.title} · ${sourceLoan.copy.inventoryCode}` : block.source === 'MANUAL' ? 'Bloqueio manual' : '—'}</td></tr> })}</tbody></table></div> : <p className="py-3 text-[11px] text-[#718096]">Nenhum bloqueio registrado para esse leitor.</p>}</section>
      </>}
    {blockDialog && details && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#19294c]/45 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !blockSubmitting) closeBlockDialog() }}><section role="dialog" aria-modal="true" aria-labelledby="block-reader-title" className={`${pageCardClass} w-full max-w-[560px]`}><div className="mb-4 flex items-start justify-between gap-3"><div><h2 id="block-reader-title" className="text-[16px] font-bold text-[#19294c]">{blockDialog === 'form' ? 'Bloquear por inadimplência' : 'Confirmar bloqueio'}</h2><p className="text-[10px] text-[#718096]">{details.name} · {details.type === 'STUDENT' ? 'aluno' : 'professor'} · matrícula {details.registrationNumber}</p></div><button type="button" disabled={blockSubmitting} onClick={closeBlockDialog} aria-label="Fechar" className="rounded p-1 text-[#315bbd] hover:bg-[#eef3ff]"><X aria-hidden="true" className="size-5" /></button></div>{blockDialog === 'form' ? <><div className="space-y-3"><label className="flex flex-col gap-1 text-[10px] font-medium text-[#52627f]">Valor em aberto (R$)<input inputMode="numeric" value={amount ? formattedAmount : ''} onChange={(event) => { const digits = event.target.value.replace(/\D/g, '').slice(0, 12); setAmount(digits); setFieldErrors((current) => ({ ...current, amount: undefined })) }} aria-invalid={Boolean(fieldErrors.amount)} className="h-[38px] rounded-[8px] border border-[#8392a8] px-2.5 text-[12px] text-[#19294c] outline-none focus:border-[#315bbd] focus:ring-2 focus:ring-[#315bbd]/20 aria-[invalid=true]:border-[#c43d4b]" />{fieldErrors.amount && <span role="alert" className="text-[10px] text-[#b42331]">{fieldErrors.amount}</span>}</label><label className="flex flex-col gap-1 text-[10px] font-medium text-[#52627f]">Motivo<textarea value={reason} onChange={(event) => { setReason(event.target.value); setFieldErrors((current) => ({ ...current, reason: undefined })) }} maxLength={1900} placeholder="Descreva a pendência, ex.: multa de atraso não paga" aria-invalid={Boolean(fieldErrors.reason)} className="min-h-[82px] resize-y rounded-[8px] border border-[#8392a8] px-2.5 py-2 text-[11px] text-[#19294c] outline-none placeholder:text-[#8792a5] focus:border-[#315bbd] focus:ring-2 focus:ring-[#315bbd]/20 aria-[invalid=true]:border-[#c43d4b]" />{fieldErrors.reason && <span role="alert" className="text-[10px] text-[#b42331]">{fieldErrors.reason}</span>}</label></div><p className="mt-2 text-[10px] text-[#718096]">O bloqueio vale por tempo indeterminado até ser removido por um bibliotecário.</p><div className="mt-4 flex justify-end gap-2 border-t border-[#e6e9ef] pt-3"><button type="button" onClick={closeBlockDialog} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" onClick={validateBlockForm} className={pagePrimaryButtonClass}>Continuar</button></div></> : <><dl className="grid grid-cols-1 gap-3 sm:grid-cols-2"><Detail label="Valor em aberto" value={`R$ ${formattedAmount}`} /><Detail label="Tipo de bloqueio" value="Por inadimplência" /><div className="sm:col-span-2"><Detail label="Motivo" value={reason} /></div></dl>{blockError && <div role="alert" className="mt-3 rounded-[10px] border border-[#f1c4c8] bg-[#fff5f5] px-3 py-2.5 text-[11px] text-[#a52836]"><div className="flex items-start gap-2"><AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" /><div><p className="font-bold">Não foi possível bloquear o leitor</p><p className="mt-1">{blockError}</p></div></div></div>}<aside className="mt-3 rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] p-3"><p className="text-[9px] font-bold uppercase text-[#315bbd]">O que acontece ao confirmar</p><p className="mt-1 text-[11px] leading-4 text-[#293d70]">O leitor não poderá fazer novos empréstimos nem renovações. Os empréstimos em andamento, as datas de devolução e as multas não mudam.</p></aside><div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e6e9ef] pt-3"><p role="note" className="text-[10px] text-[#718096]">O valor em aberto acima é apenas informativo e não será salvo. O sistema registrará o motivo do bloqueio. O registro é permanente.</p><div className="flex gap-2"><button type="button" disabled={blockSubmitting} onClick={() => { setBlockError(''); setBlockDialog('form') }} className={pageSecondaryButtonClass}>Voltar</button><button type="button" disabled={blockSubmitting} onClick={() => void confirmBlock()} className="inline-flex min-h-[38px] min-w-[172px] items-center justify-center gap-2 rounded-[8px] bg-[#b42331] px-4 text-[11px] font-semibold text-white transition hover:bg-[#981d28] disabled:cursor-wait disabled:opacity-60">{blockSubmitting && <LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />}{blockSubmitting ? 'Bloqueando...' : blockError ? 'Tentar novamente' : 'Confirmar bloqueio'}</button></div></div></>}</section></div>}
  </div></DashboardLayout>
}
