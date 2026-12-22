import { useEffect, useState, type FormEvent } from 'react'
import { AlertCircle, BookOpen, Info, LoaderCircle, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DashboardLayout } from '@/components/DashboardLayout'
import {
  pageCardClass,
  pageContentClass,
  pageDescriptionClass,
  pageFieldClass,
  pageLabelClass,
  pagePrimaryButtonClass,
  pageSecondaryButtonClass,
  pageTitleClass,
} from '@/lib/pageStyles'

type DemandRule = { maxCopies: number; minPressure: number }
type DemandBook = {
  id: string
  title: string
  authors: string[]
  totalCopies: number
  availableCopies: number
  loanedCopies: number
  reservedCopies: number
  waitingReaders: number
  periodLoans: number
  pressure: number
}
type DemandResult = { period: { startDate: string; endDate: string }; books: DemandBook[] }
// TODO(backend): add these existing preload methods to the global renderer declaration.
type DemandApi = typeof window.authAPI & {
  searchHighDemandBooks: (filters?: { startDate: string; endDate: string }) => Promise<DemandResult>
  getBookDemandRule: () => Promise<DemandRule | null>
}

const api = window.authAPI as DemandApi

function toDateInput(value: Date) {
  const year = value.getFullYear()
  const month = String(value.getMonth() + 1).padStart(2, '0')
  const day = String(value.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDate(value: string) {
  const [year, month, day] = value.split('-')
  return `${day}/${month}/${year}`
}

function dateDistance(start: string, end: string) {
  const first = new Date(`${start}T00:00:00.000Z`).getTime()
  const last = new Date(`${end}T00:00:00.000Z`).getTime()
  return Math.floor((last - first) / 86_400_000) + 1
}

function errorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error)
  if (message.includes('BOOK_DEMAND_RULES_NOT_DEFINED')) return 'Os parâmetros de oferta e demanda não estão definidos. Cadastre-os em Regras de empréstimo.'
  return 'Não foi possível consultar os livros com alta demanda. Verifique sua sessão e tente novamente.'
}

export default function HighDemandBooks() {
  const [rule, setRule] = useState<DemandRule | null>(null)
  const [ruleLoading, setRuleLoading] = useState(true)
  const [ruleError, setRuleError] = useState(false)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [period, setPeriod] = useState<DemandResult['period'] | null>(null)
  const [books, setBooks] = useState<DemandBook[] | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [noCopies, setNoCopies] = useState(false)
  const [validationError, setValidationError] = useState('')

  useEffect(() => {
    let active = true
    void api.getBookDemandRule().then((result) => {
      if (active) setRule(result)
    }).catch(() => {
      if (active) setRuleError(true)
    }).finally(() => {
      if (active) setRuleLoading(false)
    })
    return () => { active = false }
  }, [])

  const validatePeriod = () => {
    if (Boolean(startDate) !== Boolean(endDate)) return 'Informe as datas inicial e final para definir o período.'
    if (!startDate || !endDate) return ''
    if (startDate > endDate) return 'A data inicial não pode ser posterior à data final.'
    if (dateDistance(startDate, endDate) > 365) return 'O período não pode passar de 365 dias.'
    if (endDate > toDateInput(new Date())) return 'A data final não pode ser futura.'
    return ''
  }

  const consult = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setNoCopies(false)
    setBooks(null)
    const invalid = validatePeriod()
    if (invalid) {
      setValidationError(invalid)
      return
    }
    setValidationError('')
    setLoading(true)
    try {
      const result = startDate && endDate
        ? await api.searchHighDemandBooks({ startDate, endDate })
        : await api.searchHighDemandBooks()
      setPeriod(result.period)
      setBooks(result.books)
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause)
      if (message.includes('BOOK_DEMAND_NO_COPIES')) setNoCopies(true)
      else setError(errorMessage(cause))
    } finally {
      setLoading(false)
    }
  }

  const restorePeriod = () => {
    setStartDate('')
    setEndDate('')
    setPeriod(null)
    setBooks(null)
    setError('')
    setNoCopies(false)
    setValidationError('')
  }

  const settingsUnavailable = !ruleLoading && (ruleError || !rule)

  return <DashboardLayout><main className={pageContentClass}>
    <header className="mb-5">
      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#315bbd]">Livros</p>
      <h1 className={pageTitleClass}>Livros com alta demanda</h1>
      <p className={pageDescriptionClass}>Livros com poucos exemplares e muita procura, para decidir onde adicionar exemplares.</p>
    </header>

    {settingsUnavailable && <div role={ruleError ? 'alert' : 'status'} className={`mb-4 flex items-start gap-3 rounded-lg border p-4 ${ruleError ? 'border-[#f1b7bd] bg-[#fff0f1] text-[#a52836]' : 'border-[#f1d5a8] bg-[#fff7e8] text-[#805000]'}`}>
      <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <div className="min-w-0 flex-1"><h2 className="text-sm font-bold">{ruleError ? 'Não foi possível carregar os parâmetros' : 'Parâmetros de oferta e demanda não definidos'}</h2><p className="mt-1 text-xs">{ruleError ? 'Verifique sua sessão e atualize a página.' : 'Sem o limite máximo de exemplares e o índice mínimo de pressão não é possível identificar os livros.'}</p>{!ruleError && <p className="mt-1 text-xs font-semibold">O que fazer: cadastre os parâmetros em Regras de empréstimo.</p>}</div>
      {!ruleError && <Link to="/loan-rules" className={`${pageSecondaryButtonClass} shrink-0`}>Regras de empréstimo</Link>}
    </div>}

    <section className={pageCardClass}>
      <div className="mb-4 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-lg bg-[#edf2ff] text-[#315bbd]"><Search aria-hidden="true" className="size-4" /></span><div><h2 className="text-sm font-bold text-[#19294c]">Período da consulta</h2><p className="text-xs text-[#718096]">O período padrão é de 90 dias até hoje. Mínimo de 1 e máximo de 365 dias.</p></div></div>
      <form onSubmit={consult} noValidate>
        <div className="grid gap-3 sm:grid-cols-[minmax(130px,0.7fr)_minmax(130px,0.7fr)_minmax(220px,2fr)] sm:items-end">
          <label className={pageLabelClass}><span>Data inicial</span><input type="date" value={startDate} onChange={(event) => { setStartDate(event.target.value); setValidationError('') }} className={pageFieldClass} aria-invalid={Boolean(validationError)} /></label>
          <label className={pageLabelClass}><span>Data final</span><input type="date" value={endDate} onChange={(event) => { setEndDate(event.target.value); setValidationError('') }} className={pageFieldClass} aria-invalid={Boolean(validationError)} /></label>
          <p className="text-xs leading-5 text-[#718096]">Período aplicado: <strong>{period ? dateDistance(period.startDate, period.endDate) : 90} dias</strong> · {ruleLoading ? <span>Carregando parâmetros da biblioteca…</span> : rule ? <>Limites da biblioteca: oferta de até <strong>{rule.maxCopies} exemplares</strong> e índice de pressão a partir de <strong>{rule.minPressure.toFixed(2)}</strong></> : <strong className="text-[#a52836]">Limites da biblioteca: não definidos</strong>}</p>
        </div>
        {validationError && <p role="alert" className="mt-2 text-xs font-medium text-[#b42331]">{validationError}</p>}
        <div className="mt-4 flex flex-col gap-3 border-t border-[#e6e9ef] pt-4 sm:flex-row sm:items-center"><p className="flex-1 text-[10px] text-[#718096]">Os valores vêm das regras de empréstimo e esta consulta não altera nenhum dado.</p><div className="flex justify-end gap-2"><button type="button" onClick={restorePeriod} className={pageSecondaryButtonClass}>Restaurar período padrão</button><button type="submit" disabled={loading || ruleLoading || settingsUnavailable} className={pagePrimaryButtonClass}>{loading || ruleLoading ? <LoaderCircle aria-hidden="true" className="mr-2 size-4 animate-spin" /> : <Search aria-hidden="true" className="mr-2 size-4" />}{loading ? 'Consultando...' : ruleLoading ? 'Carregando...' : 'Consultar'}</button></div></div>
      </form>
    </section>

    <section aria-live="polite" className={`mt-4 ${pageCardClass}`}>
      {loading ? <div className="flex min-h-52 flex-col items-center justify-center text-center"><LoaderCircle aria-hidden="true" className="size-7 animate-spin text-[#315bbd]" /><h2 className="mt-3 text-sm font-bold text-[#19294c]">Consultando livros</h2><p className="mt-1 text-xs text-[#718096]">Aguarde enquanto analisamos oferta e demanda no período.</p></div>
        : error ? <div role="alert" className="flex min-h-52 flex-col items-center justify-center text-center"><AlertCircle aria-hidden="true" className="size-7 text-[#b42331]" /><h2 className="mt-3 text-sm font-bold text-[#19294c]">Falha na consulta</h2><p className="mt-1 text-xs text-[#718096]">{error}</p><button type="button" onClick={(event) => { const form = event.currentTarget.closest('main')?.querySelector('form'); form?.requestSubmit() }} className={`${pageSecondaryButtonClass} mt-4`}>Tentar novamente</button></div>
        : noCopies ? <div className="flex min-h-52 flex-col items-center justify-center text-center"><Info aria-hidden="true" className="size-7 text-[#315bbd]" /><h2 className="mt-3 text-sm font-bold text-[#19294c]">Não há dados para analisar</h2><p className="mt-1 text-xs text-[#718096]">Ainda não há exemplares cadastrados para esta consulta. Cadastre livros e exemplares para usar este recurso.</p></div>
        : books === null ? <div className="flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-[#c6cedb] px-4 text-center"><span className="flex size-11 items-center justify-center rounded-full bg-[#edf2ff] text-[#315bbd]"><BookOpen aria-hidden="true" className="size-5" /></span><h2 className="mt-3 text-sm font-bold text-[#19294c]">Pronto para consultar</h2><p className="mt-1 max-w-md text-xs text-[#718096]">Os filtros já vêm com os últimos 90 dias. Acione “Consultar” para ver os livros com pouca oferta e muita demanda.</p></div>
          : books.length === 0 ? <div className="flex min-h-52 flex-col items-center justify-center text-center"><Search aria-hidden="true" className="size-7 text-[#315bbd]" /><h2 className="mt-3 text-sm font-bold text-[#19294c]">Nenhum livro encontrado</h2><p className="mt-1 text-xs text-[#718096]">Nenhum livro com pouca oferta e muita demanda neste período. Tente ampliar o período.</p></div>
            : <><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="text-sm font-bold text-[#19294c]">Resultados</h2><p className="text-[10px] text-[#718096]">{books.length} {books.length === 1 ? 'livro encontrado' : 'livros encontrados'} · de {formatDate(period?.startDate ?? '')} a {formatDate(period?.endDate ?? '')}</p></div><div className="overflow-x-auto"><table className="w-full min-w-[850px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="border-y border-[#dfe3ea] bg-[#f7f9fc] text-[9px] font-semibold uppercase text-[#718096]"><th className="px-2 py-3">Título</th><th className="px-2 py-3">Autores</th><th className="px-2 py-3">Exemplares</th><th className="px-2 py-3">Disponíveis</th><th className="px-2 py-3">Emprestados</th><th className="px-2 py-3">Reservados</th><th className="px-2 py-3">Na fila</th><th className="px-2 py-3">Empr. no período</th><th className="px-2 py-3">Índice de pressão</th><th className="px-2 py-3"> </th></tr></thead><tbody>{books.map((book) => <tr key={book.id} className="border-b border-[#e6e9ef] last:border-0"><td className="px-2 py-3 font-semibold text-[#19294c]">{book.title}</td><td className="px-2 py-3">{book.authors.join(', ') || '—'}</td><td className="px-2 py-3">{book.totalCopies}</td><td className="px-2 py-3">{book.availableCopies}</td><td className="px-2 py-3">{book.loanedCopies}</td><td className="px-2 py-3">{book.reservedCopies}</td><td className="px-2 py-3">{book.waitingReaders}</td><td className="px-2 py-3">{book.periodLoans}</td><td className="px-2 py-3"><span className="whitespace-nowrap rounded-full bg-[#fff7e8] px-2 py-1 text-[10px] font-semibold text-[#805000]">{book.pressure.toFixed(2)} · alta</span></td><td className="px-2 py-3"><Link to={`/books/search/${book.id}`} className="font-semibold text-[#315bbd] hover:underline">Ver →</Link></td></tr>)}</tbody></table></div></>}
    </section>
    {!ruleLoading && settingsUnavailable && <p className="sr-only"><Info aria-hidden="true" />Consulte as regras de empréstimo antes de analisar a demanda.</p>}
  </main></DashboardLayout>
}
