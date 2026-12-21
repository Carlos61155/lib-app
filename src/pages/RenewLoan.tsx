import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, LoaderCircle, Search } from 'lucide-react'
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

type Loan = Awaited<ReturnType<typeof window.authAPI.searchOngoingLoans>>[number]
type RenewalResult = Awaited<ReturnType<typeof window.authAPI.renewLoan>>

function formatDate(value: Date | string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR').format(date)
}

function readerName(loan: Loan) {
  return loan.student?.person.name ?? loan.professor?.person.name ?? 'Leitor'
}

function readerRegistration(loan: Loan) {
  return loan.student?.registrationNumber ?? loan.professor?.registrationNumber ?? '—'
}

function renewalErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error)
  if (message.includes('LOAN_NOT_IN_PROGRESS')) return 'Este empréstimo não está mais em andamento. Atualize a busca e tente novamente.'
  if (message.includes('LOAN_COPY_NOT_FOUND')) return 'O exemplar não foi encontrado. Atualize a busca e tente novamente.'
  if (message.includes('LOAN_COPY_STATUS_INVALID')) return 'O exemplar não está disponível para renovação.'
  if (message.includes('LOAN_OVERDUE_CANNOT_RENEW')) return 'Empréstimos em atraso não podem ser renovados.'
  if (message.includes('LOAN_READER_BLOCKED')) return 'O leitor está bloqueado ou possui outro empréstimo em atraso.'
  if (message.includes('LOAN_RENEWAL_LIMIT_REACHED')) return 'Este empréstimo já atingiu o limite de renovações.'
  if (message.includes('LOAN_BOOK_HAS_WAITLIST')) return 'O livro possui leitores na lista de espera e não pode ser renovado.'
  if (message.includes('LOAN_RULE_NOT_FOUND')) return 'Não há regra de renovação configurada para este tipo de leitor.'
  return 'Não foi possível renovar o empréstimo. Tente novamente.'
}

export default function RenewLoan() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Loan[] | null>(null)
  const [selected, setSelected] = useState<Loan | null>(null)
  const [searching, setSearching] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [renewalResult, setRenewalResult] = useState<RenewalResult | null>(null)
  const [error, setError] = useState('')

  async function searchLoans(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const term = query.trim()
    setError('')
    setSelected(null)
    setRenewalResult(null)
    if (term.length < 2 || term.length > 120) {
      setResults(null)
      setError(term.length > 120
        ? 'Use no máximo 120 caracteres para buscar um empréstimo.'
        : 'Informe pelo menos 2 caracteres para buscar um empréstimo.')
      return
    }

    setSearching(true)
    try {
      const found = await Promise.all([
        window.authAPI.searchOngoingLoans({ name: term }),
        window.authAPI.searchOngoingLoans({ registrationNumber: term }),
        window.authAPI.searchOngoingLoans({ title: term }),
        window.authAPI.searchOngoingLoans({ inventoryCode: term }),
      ])
      const unique = new Map<string, Loan>()
      found.flat().forEach((loan) => unique.set(loan.id, loan))
      setResults([...unique.values()].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()))
    } catch {
      setResults(null)
      setError('Não foi possível buscar empréstimos em andamento. Tente novamente.')
    } finally {
      setSearching(false)
    }
  }

  async function confirmRenewal() {
    if (!selected) return
    setConfirming(true)
    setError('')
    try {
      const renewed = await window.authAPI.renewLoan({ inventoryCode: selected.copy.inventoryCode })
      setRenewalResult(renewed)
      setSelected(null)
      setConfirmOpen(false)
      setResults((current) => current?.filter((loan) => loan.id !== renewed.loanId) ?? current)
    } catch (renewalError) {
      setError(renewalErrorMessage(renewalError))
      setConfirmOpen(false)
    } finally {
      setConfirming(false)
    }
  }

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-4">
      <h1 className={pageTitleClass}>Renovar empréstimo</h1>
      <p className={pageDescriptionClass}>Busque o empréstimo em andamento pelo leitor, livro ou código de tombo.</p>
    </header>

    {renewalResult && <section aria-live="polite" className={`${pageCardClass} mb-3`}>
      <div className="mb-4 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-[#e5f5ee] text-[#168254]"><CheckCircle2 aria-hidden="true" className="size-5" /></span><div><h2 className="text-[14px] font-bold text-[#19294c]">Empréstimo renovado</h2><p className="text-[10px] text-[#718096]">{renewalResult.reader.name} · {renewalResult.bookTitle} · tombo {renewalResult.inventoryCode}</p></div></div>
      <dl className="grid gap-3 sm:grid-cols-3"><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Devolução anterior</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{formatDate(renewalResult.previousDueDate)}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Nova devolução</dt><dd className="mt-1 text-[11px] font-semibold text-[#16804d]">{formatDate(renewalResult.newDueDate)}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Renovações realizadas</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{renewalResult.renewalCount}</dd></div></dl>
    </section>}

    <section className={pageCardClass}>
      <form onSubmit={searchLoans}>
        <label className={pageLabelClass}>
          <span>Buscar empréstimo em andamento</span>
          <span className="flex gap-2">
            <span className="relative min-w-0 flex-1">
              <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8792a5]" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} maxLength={120} autoComplete="off" placeholder="Nome ou matrícula do usuário, título do livro ou código de tombo" className={`${pageFieldClass} pl-9`} />
            </span>
            <button type="submit" disabled={searching} className={pagePrimaryButtonClass}>
              {searching ? <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" /> : <Search aria-hidden="true" className="mr-2 size-3.5" />}
              {searching ? 'Buscando...' : 'Buscar'}
            </button>
          </span>
        </label>
      </form>
      {error && <p role="alert" className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[10px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />{error}</p>}
    </section>

    {results !== null ? <section aria-live="polite" className={`mt-3 ${pageCardClass}`}>
      {results.length ? <>
        <h2 className="mb-3 text-[13px] font-bold text-[#19294c]">{results.length} {results.length === 1 ? 'empréstimo encontrado' : 'empréstimos encontrados'}</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-[10px] text-[#52627f]">
            <thead><tr className="border-y border-[#dfe3ea] bg-[#f7f9fc] text-[9px] font-semibold uppercase text-[#718096]"><th className="px-3 py-2">Usuário</th><th className="px-3 py-2">Livro</th><th className="px-3 py-2">Tombo</th><th className="px-3 py-2">Devolução</th><th className="px-3 py-2">Renovações</th><th className="px-3 py-2 text-right">Ação</th></tr></thead>
            <tbody>{results.map((loan) => <tr key={loan.id} className="border-b border-[#e6e9ef] last:border-0 hover:bg-[#fafbfe]">
              <td className="px-3 py-3 font-semibold text-[#19294c]">{readerName(loan)}<span className="mt-0.5 block text-[9px] font-normal text-[#718096]">Matrícula {readerRegistration(loan)}</span></td>
              <td className="px-3 py-3">{loan.copy.book.title}</td><td className="px-3 py-3 font-mono">{loan.copy.inventoryCode}</td><td className="px-3 py-3">{formatDate(loan.dueDate)}</td><td className="px-3 py-3">{loan.renewalCount}</td>
              <td className="px-3 py-3 text-right"><button type="button" onClick={() => setSelected(loan)} className="inline-flex min-h-[30px] items-center justify-center rounded-[7px] border border-[#c6cedb] bg-white px-3 text-[9px] font-semibold text-[#315bbd] transition hover:border-[#315bbd] hover:bg-[#eef3ff]">Selecionar</button></td>
            </tr>)}</tbody>
          </table>
        </div>
      </> : <div className="flex min-h-[130px] flex-col items-center justify-center px-4 py-6 text-center"><p className="text-[12px] font-bold text-[#19294c]">Nenhum empréstimo em andamento</p><p className="mt-1 text-[10px] text-[#718096]">Não foram encontrados empréstimos para esta busca.</p></div>}
    </section> : <section className={`mt-3 ${pageCardClass}`}><div className="flex min-h-[110px] items-center justify-center rounded-[8px] border border-dashed border-[#c6cedb] px-4 text-center text-[10px] text-[#718096]">Busque um empréstimo para iniciar a renovação.</div></section>}

    {selected && <section className={`mt-3 ${pageCardClass}`}><div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[13px] font-bold text-[#19294c]">Empréstimo selecionado</h2><button type="button" onClick={() => { setSelected(null); setError('') }} className="text-[11px] font-semibold text-[#315bbd]">Trocar empréstimo</button></div><dl className="grid grid-cols-2 gap-x-5 gap-y-4 md:grid-cols-3"><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Usuário</dt><dd className="mt-1 text-[11px] text-[#19294c]">{readerName(selected)} · {readerRegistration(selected)}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Livro</dt><dd className="mt-1 text-[11px] text-[#19294c]">{selected.copy.book.title}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Tombo</dt><dd className="mt-1 text-[11px] text-[#19294c]">{selected.copy.inventoryCode}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Empréstimo</dt><dd className="mt-1 text-[11px] text-[#19294c]">{formatDate(selected.loanDate)}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Devolução atual</dt><dd className="mt-1 text-[11px] text-[#19294c]">{formatDate(selected.dueDate)}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Renovações realizadas</dt><dd className="mt-1 text-[11px] text-[#19294c]">{selected.renewalCount}</dd></div></dl>
      {error && <p role="alert" className="mt-4 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[10px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />{error}</p>}
      <div className="mt-4 flex justify-end border-t border-[#e6e9ef] pt-3"><button type="button" onClick={() => setConfirmOpen(true)} className={pagePrimaryButtonClass}>Renovar empréstimo</button></div>
    </section>}

    {confirmOpen && selected && <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101828]/45 px-4 py-6" onMouseDown={(event) => { if (event.target === event.currentTarget && !confirming) setConfirmOpen(false) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="renew-loan-confirm-title" className="my-auto w-full max-w-[500px] rounded-[10px] bg-white p-5 shadow-[0_16px_50px_rgba(16,24,40,0.24)] sm:p-7">
        <h2 id="renew-loan-confirm-title" className="text-[16px] font-bold leading-6 text-[#19294c]">Confirmar renovação</h2>
        <p className="mt-1 text-[10px] text-[#718096]">{readerName(selected)} · {selected.copy.book.title} · tombo {selected.copy.inventoryCode}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2"><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Devolução atual</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{formatDate(selected.dueDate)}</dd></div><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Renovações realizadas</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{selected.renewalCount}</dd></div></dl>
        <p className="mt-3 rounded-[8px] bg-[#edf2ff] px-3 py-2 text-[9px] leading-4 text-[#365a7e]">A renovação depende das regras do empréstimo, da situação do leitor e da lista de espera do livro.</p>
        <div className="mt-4 flex justify-end gap-2"><button type="button" disabled={confirming} onClick={() => setConfirmOpen(false)} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" disabled={confirming} onClick={() => void confirmRenewal()} className={pagePrimaryButtonClass}>{confirming && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{confirming ? 'Renovando...' : 'Confirmar renovação'}</button></div>
      </section>
    </div>}
  </div></DashboardLayout>
}
