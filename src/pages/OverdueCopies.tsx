import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { AlertCircle, BookOpen, CheckCircle2, Info, LoaderCircle, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DashboardLayout } from '@/components/DashboardLayout'
import {
  pageCardClass,
  pageContentClass,
  pageFieldClass,
  pageLabelClass,
  pagePrimaryButtonClass,
  pageSecondaryButtonClass,
  pageTitleClass,
} from '@/lib/pageStyles'

type OverdueLoan = Awaited<ReturnType<typeof window.authAPI.searchOverdueLoans>>[number]
type ReaderType = '' | 'STUDENT' | 'PROFESSOR'
type ReaderStatus = '' | 'ACTIVE' | 'BLOCKED'

type Filters = {
  readerType: ReaderType
  minOverdueDays: string
  readerStatus: ReaderStatus
  text: string
}

const initialFilters: Filters = {
  readerType: 'STUDENT',
  minOverdueDays: '7',
  readerStatus: '',
  text: '',
}

function formatDate(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value)
  return new Intl.DateTimeFormat('pt-BR').format(date)
}

function formatTimestamp(value: Date | string | null) {
  if (!value) return ''
  const date = value instanceof Date ? value : new Date(value)
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(date)
}

function readerTypeLabel(type: ReaderType) {
  if (type === 'STUDENT') return 'aluno'
  if (type === 'PROFESSOR') return 'professor'
  return 'todos'
}

function filterDescription(filters: Filters) {
  const parts = [
    filters.readerType ? `tipo ${readerTypeLabel(filters.readerType)}` : '',
    filters.minOverdueDays ? `mínimo de ${filters.minOverdueDays} dias` : '',
    filters.readerStatus ? `leitor ${filters.readerStatus === 'BLOCKED' ? 'bloqueado' : 'ativo'}` : '',
    filters.text.trim() ? `busca “${filters.text.trim()}”` : '',
  ].filter(Boolean)
  return parts.length ? `Filtros: ${parts.join(' · ')}` : 'Todos os empréstimos em atraso'
}

export default function OverdueCopies() {
  const [filters, setFilters] = useState<Filters>(initialFilters)
  const [appliedFilters, setAppliedFilters] = useState<Filters>(initialFilters)
  const [results, setResults] = useState<OverdueLoan[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [validationErrors, setValidationErrors] = useState<{ minOverdueDays?: string; text?: string }>({})

  const search = useCallback(async (selected: Filters) => {
    setLoading(true)
    setError('')
    const minDays = selected.minOverdueDays.trim() ? Number(selected.minOverdueDays) : undefined
    try {
      const found = await window.authAPI.searchOverdueLoans({
        ...(selected.readerType ? { readerType: selected.readerType } : {}),
        ...(minDays !== undefined ? { minOverdueDays: minDays } : {}),
        ...(selected.readerStatus ? { readerStatus: selected.readerStatus } : {}),
        ...(selected.text.trim() ? { text: selected.text.trim() } : {}),
      })
      setResults(found)
      setAppliedFilters(selected)
    } catch {
      setError('Não foi possível consultar os atrasos. Ocorreu um erro e nenhum resultado novo foi exibido. Tente novamente em instantes.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void search(initialFilters)
  }, [search])

  const updateFilter = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }))
    setValidationErrors((current) => ({ ...current, [key]: undefined }))
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    const nextErrors: typeof validationErrors = {}
    if (filters.minOverdueDays.trim()) {
      const value = Number(filters.minOverdueDays)
      if (!Number.isInteger(value) || value < 1) nextErrors.minOverdueDays = 'Informe um número de dias maior ou igual a 1.'
      else if (value > 36500) nextErrors.minOverdueDays = 'O máximo permitido é 36500 dias.'
    }
    if (filters.text.trim().length === 1) nextErrors.text = 'Informe ao menos 2 caracteres.'
    setValidationErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setResults(null)
      setAppliedFilters(filters)
      return
    }
    void search(filters)
  }

  const clearFilters = () => {
    setFilters(initialFilters)
    setValidationErrors({})
    void search(initialFilters)
  }

  const undelivered = results?.filter((loan) => loan.notification?.status === 'UNDELIVERED') ?? []
  const filterSummary = filterDescription(appliedFilters)

  return <DashboardLayout><main className={pageContentClass}>
    <header className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
      <div><p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#315bbd]">Empréstimos</p><h1 className={pageTitleClass}>Exemplares atrasados</h1><p className="mt-1 text-[12px] leading-[17px] text-[#718096]">Acompanhe os empréstimos com devolução vencida e cobre a devolução dos leitores.</p></div>
      <div className="min-w-36 rounded-lg bg-white px-4 py-3 shadow-[0_8px_28px_rgba(24,43,82,0.06)]"><p className="text-[10px] font-medium uppercase text-[#718096]">Exemplares atrasados</p><p className="mt-1 text-xl font-bold leading-6 text-[#19294c]">{loading && results === null ? <LoaderCircle aria-label="Carregando total" className="size-5 animate-spin" /> : results?.length ?? 0}</p></div>
    </header>

    {undelivered.length > 0 && <aside role="status" className="mb-4 flex items-start gap-3 rounded-lg border border-[#f1d5a8] bg-[#fff7e8] p-4 text-[#805000]"><AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" /><div><h2 className="text-sm font-bold">{undelivered.length} {undelivered.length === 1 ? 'aviso de atraso não foi entregue' : 'avisos de atraso não foram entregues'}</h2>{undelivered.map((loan) => <p key={loan.id} className="mt-1 text-xs">{loan.reader.name} ({loan.inventoryCode}) não recebeu o e-mail. <strong>O que fazer:</strong> contate o leitor por outro meio. Os dados de contato estão nos detalhes do leitor.</p>)}</div></aside>}

    <section className={pageCardClass}>
      <div className="mb-4 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg bg-[#edf2ff] text-[#315bbd]"><Search aria-hidden="true" className="size-4" /></span><div><h2 className="text-sm font-bold text-[#19294c]">Filtros</h2><p className="text-xs text-[#8792a5]">A lista mostra todos os atrasos. Use os filtros para refinar.</p></div></div>
      <form onSubmit={submit} noValidate>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(120px,0.75fr)_minmax(150px,0.9fr)_minmax(150px,0.9fr)_minmax(230px,1.6fr)]">
          <label className={pageLabelClass}><span>Tipo do leitor</span><select value={filters.readerType} onChange={(event) => updateFilter('readerType', event.target.value as ReaderType)} className={pageFieldClass}><option value="">Todos</option><option value="STUDENT">Aluno</option><option value="PROFESSOR">Professor</option></select></label>
          <label className={pageLabelClass}><span>Mínimo de dias de atraso</span><input value={filters.minOverdueDays} onChange={(event) => updateFilter('minOverdueDays', event.target.value)} inputMode="numeric" autoComplete="off" className={pageFieldClass} aria-invalid={Boolean(validationErrors.minOverdueDays)} aria-describedby={validationErrors.minOverdueDays ? 'minimum-days-error' : undefined} />{validationErrors.minOverdueDays && <span id="minimum-days-error" role="alert" className="text-[10px] font-normal text-[#b42331]">{validationErrors.minOverdueDays}</span>}</label>
          <label className={pageLabelClass}><span>Situação do leitor</span><select value={filters.readerStatus} onChange={(event) => updateFilter('readerStatus', event.target.value as ReaderStatus)} className={pageFieldClass}><option value="">Todas</option><option value="ACTIVE">Ativo</option><option value="BLOCKED">Bloqueado</option></select></label>
          <label className={pageLabelClass}><span>Nome do leitor, título ou tombo</span><input value={filters.text} onChange={(event) => updateFilter('text', event.target.value)} maxLength={120} autoComplete="off" placeholder="Ex: Dom Casmurro ou 00112" className={pageFieldClass} aria-invalid={Boolean(validationErrors.text)} aria-describedby={validationErrors.text ? 'overdue-text-error' : undefined} />{validationErrors.text && <span id="overdue-text-error" role="alert" className="text-[10px] font-normal text-[#b42331]">{validationErrors.text}</span>}</label>
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-[#e6e9ef] pt-4 sm:flex-row sm:items-center"><p className="flex flex-1 items-center gap-2 text-[10px] text-[#8792a5]"><Info aria-hidden="true" className="size-3.5 shrink-0" />Você também pode apertar <kbd className="rounded bg-[#e6e9ef] px-1.5 py-0.5 font-semibold text-[#52627f]">Enter</kbd> para buscar.</p><div className="flex justify-end gap-2"><button type="button" onClick={clearFilters} className={pageSecondaryButtonClass}>Limpar filtros</button><button type="submit" disabled={loading} className={pagePrimaryButtonClass}>{loading && <LoaderCircle aria-hidden="true" className="mr-2 size-4 animate-spin" />}{loading ? 'Filtrando...' : 'Filtrar'}</button></div></div>
      </form>
    </section>

    {error && <div role="alert" className="mt-4 flex items-start gap-3 rounded-lg border border-[#f1b7bd] bg-[#fff0f1] p-4 text-[#a52836]"><AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" /><div><h2 className="text-sm font-bold">Não foi possível consultar os atrasos</h2><p className="mt-1 text-xs">{error}</p></div></div>}

    <section aria-live="polite" className={`mt-4 ${pageCardClass}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="text-sm font-bold text-[#19294c]">Atrasos</h2><p className="text-[10px] text-[#718096]">{filterSummary}</p></div>
      {loading && results === null ? <div className="flex min-h-52 flex-col items-center justify-center text-center"><LoaderCircle aria-hidden="true" className="size-7 animate-spin text-[#315bbd]" /><h3 className="mt-3 text-sm font-bold text-[#19294c]">Carregando atrasos</h3><p className="mt-1 text-xs text-[#718096]">Aguarde enquanto consultamos os empréstimos vencidos.</p></div>
        : Object.keys(validationErrors).length > 0 ? <div className="flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-[#c6cedb] px-4 text-center"><BookOpen aria-hidden="true" className="size-7 text-[#315bbd]" /><h3 className="mt-3 text-sm font-bold text-[#19294c]">Corrija os filtros</h3><p className="mt-1 text-xs text-[#718096]">Os valores foram mantidos. Ajuste os campos destacados e filtre de novo.</p></div>
          : results === null || results.length === 0 ? <div className="flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-[#c6cedb] px-4 text-center">{error ? <BookOpen aria-hidden="true" className="size-7 text-[#315bbd]" /> : <CheckCircle2 aria-hidden="true" className="size-7 text-[#168254]" />}<h3 className="mt-3 text-sm font-bold text-[#19294c]">{error ? 'Nenhum resultado novo' : results === null ? 'Carregando atrasos' : 'Nenhum exemplar está atrasado'}</h3><p className="mt-1 text-xs text-[#718096]">{error ? 'Os filtros foram mantidos. Tente filtrar novamente.' : results === null ? 'Aguarde enquanto consultamos os empréstimos vencidos.' : 'Todos os empréstimos em andamento estão no prazo.'}</p></div>
          : <div className="overflow-x-auto"><table className="w-full min-w-[920px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="border-y border-[#dfe3ea] bg-[#f7f9fc] text-[9px] font-semibold uppercase text-[#718096]"><th className="px-2 py-3">Tombo</th><th className="px-2 py-3">Título</th><th className="px-2 py-3">Leitor</th><th className="px-2 py-3">Situação</th><th className="px-2 py-3">Empréstimo</th><th className="px-2 py-3">Previsão</th><th className="px-2 py-3">Atraso</th><th className="px-2 py-3">Bloqueio estimado</th><th className="px-2 py-3">Aviso</th><th className="px-2 py-3"> </th></tr></thead><tbody>{results.map((loan) => <tr key={loan.id} className="border-b border-[#e6e9ef] last:border-0"><td className="px-2 py-3 font-semibold text-[#19294c]">{loan.inventoryCode}</td><td className="px-2 py-3 font-medium text-[#19294c]">{loan.bookTitle}</td><td className="px-2 py-3">{loan.reader.name}<span className="mt-0.5 block text-[9px] text-[#718096]">{loan.reader.type === 'STUDENT' ? 'aluno' : 'professor'}</span></td><td className="px-2 py-3"><span className={`whitespace-nowrap rounded-full px-2 py-1 text-[9px] font-semibold ${loan.reader.status === 'BLOCKED' ? 'bg-[#fff0f1] text-[#a52836]' : 'bg-[#e5f5ee] text-[#168254]'}`}>{loan.reader.status === 'BLOCKED' ? 'Bloqueado' : 'Ativo'}</span></td><td className="px-2 py-3">{formatDate(loan.loanDate)}</td><td className="px-2 py-3">{formatDate(loan.dueDate)}</td><td className="px-2 py-3"><span className={`rounded-full px-2 py-1 text-[10px] font-bold ${loan.overdueDays >= 30 ? 'bg-[#fff0f1] text-[#a52836]' : 'bg-[#fff7e8] text-[#805000]'}`}>{loan.overdueDays} {loan.overdueDays === 1 ? 'dia' : 'dias'}</span></td><td className="px-2 py-3">{loan.estimatedPenaltyDays} {loan.estimatedPenaltyDays === 1 ? 'dia' : 'dias'}</td><td className="px-2 py-3">{loan.notification?.status === 'UNDELIVERED' ? <span className="rounded-full bg-[#fff0f1] px-2 py-1 text-[9px] font-semibold text-[#a52836]">Aviso não entregue</span> : loan.notification?.status === 'SENT' ? <span className="rounded-full bg-[#e5f5ee] px-2 py-1 text-[9px] font-semibold text-[#168254]">Notificado {formatTimestamp(loan.notification.lastNotifiedAt)}</span> : <span className="rounded-full bg-[#fff7e8] px-2 py-1 text-[9px] font-semibold text-[#805000]">{loan.notification?.status === 'PENDING' ? 'Aviso pendente' : 'Não notificado'}</span>}</td><td className="px-2 py-3"><Link to={`/users/search/${loan.reader.type}/${loan.reader.id}`} className="whitespace-nowrap font-semibold text-[#315bbd] hover:underline">Ver →</Link></td></tr>)}</tbody></table></div>}
      {/* TODO(backend): expose a monetary penalty contract if monetary fines are part of the official overdue policy. */}
      <p className="mt-3 text-[10px] text-[#718096]">O bloqueio estimado é calculado em dias conforme a regra vigente no empréstimo.</p>
    </section>
  </main></DashboardLayout>
}
