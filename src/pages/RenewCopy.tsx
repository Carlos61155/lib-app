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
type Copy = Awaited<ReturnType<typeof window.authAPI.getCopyDetails>>
type Renewal = Awaited<ReturnType<typeof window.authAPI.renewLoan>>

function asDate(value: Date | string) {
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate())
  const [year, month, day] = value.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat('pt-BR').format(asDate(value))
}

function addDays(value: Date | string, days: number) {
  const date = asDate(value)
  date.setDate(date.getDate() + days)
  return date
}

function readerName(loan: Loan) {
  return loan.student?.person.name ?? loan.professor?.person.name ?? 'Leitor'
}

function errorDetails(error: unknown): [string, string] {
  const message = error instanceof Error ? error.message : String(error)
  if (message.includes('LOAN_COPY_NOT_FOUND')) return ['Exemplar não encontrado', 'Confira o código de tombo informado e tente novamente.']
  if (message.includes('LOAN_NOT_IN_PROGRESS')) return ['Este exemplar não tem empréstimo em andamento', 'Só empréstimos em andamento podem ser renovados.']
  if (message.includes('LOAN_OVERDUE_CANNOT_RENEW')) return ['Empréstimo em atraso não pode ser renovado', 'Registre a devolução em Empréstimos › Receber exemplar.']
  if (message.includes('LOAN_READER_BLOCKED')) return ['Leitor bloqueado não pode renovar', 'Regularize o atraso e desbloqueie o leitor em Usuários › Desbloquear usuários.']
  if (message.includes('LOAN_RENEWAL_LIMIT_REACHED')) return ['Limite de renovações atingido', 'Peça ao leitor que devolva o exemplar antes de realizar um novo empréstimo.']
  if (message.includes('LOAN_BOOK_HAS_WAITLIST')) return ['Livro com leitores na lista de espera não pode ser renovado', 'Peça ao leitor que devolva o exemplar na data prevista.']
  if (message.includes('LOAN_READER_NOT_FOUND')) return ['Leitor não encontrado', 'Atualize os dados do empréstimo antes de tentar novamente.']
  return ['Não foi possível registrar a renovação', 'A data prevista e o número de renovações permanecem como estavam. Tente novamente.']
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="min-w-0"><dt className="text-[10px] font-semibold uppercase tracking-wide text-[#718096]">{label}</dt><dd className="mt-1 break-words text-[12px] font-medium text-[#19294c]">{children}</dd></div>
}

export default function RenewCopy() {
  const [code, setCode] = useState('')
  const [copy, setCopy] = useState<Copy | null>(null)
  const [loan, setLoan] = useState<Loan | null>(null)
  const [renewalDays, setRenewalDays] = useState<number | null>(null)
  const [renewalsLimit, setRenewalsLimit] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<[string, string] | null>(null)
  const [success, setSuccess] = useState<Renewal | null>(null)

  const lookup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setSuccess(null)
    setCopy(null)
    setLoan(null)
    const inventoryCode = code.trim()
    if (!inventoryCode) {
      setError(['Código de tombo incompleto', 'Informe o código completo para localizar o exemplar.'])
      return
    }
    setLoading(true)
    try {
      const [copies, loans, rules] = await Promise.all([
        window.authAPI.searchCopies({ inventoryCode }),
        window.authAPI.searchOngoingLoans({ inventoryCode }),
        window.authAPI.listLoanRules(),
      ])
      const matchedCopy = copies.find((item) => item.inventoryCode === inventoryCode)
      if (!matchedCopy) {
        setError(['Exemplar não encontrado', 'Confira o código de tombo informado e tente novamente.'])
        return
      }
      const details = await window.authAPI.getCopyDetails(matchedCopy.id)
      setCopy(details)
      const matchedLoan = loans.find((item) => item.copy.inventoryCode === inventoryCode)
      if (!matchedLoan) {
        setError(['Este exemplar não tem empréstimo em andamento', `O exemplar está com a situação “${details.status.toLowerCase()}”. Só empréstimos em andamento podem ser renovados.`])
        return
      }
      setLoan(matchedLoan)
      const rule = rules.find((item) => item.profile === (matchedLoan.student ? 'STUDENT' : 'PROFESSOR'))
      setRenewalDays(rule?.renewalPeriodDays ?? null)
      setRenewalsLimit(rule?.maxRenewals ?? null)
      const waitlistBooks = await window.authAPI.searchWaitlistBooks(details.book.title)
      const waitlistBook = waitlistBooks.find((book) => book.title === details.book.title)
      if (waitlistBook) {
        const entries = await window.authAPI.listBookWaitlist(waitlistBook.id)
        if (entries.some((entry) => entry.status === 'WAITING' || entry.status === 'RESERVED')) {
          setError(['Livro com leitores na lista de espera não pode ser renovado', 'Há leitores aguardando este livro. Peça ao leitor que devolva o exemplar na data prevista.'])
          return
        }
      }
      if (asDate(matchedLoan.dueDate) < asDate(new Date())) {
        setError(['Empréstimo em atraso não pode ser renovado', 'Registre a devolução em Empréstimos › Receber exemplar.'])
        return
      }
      if (matchedLoan.professor && rule?.maxRenewals === 0) {
        setError(['Este tipo de leitor não pode renovar', 'As regras de empréstimo vigentes não permitem renovações para professores.'])
        return
      }
      if (rule && matchedLoan.renewalCount >= rule.maxRenewals) {
        setError(['Limite de renovações atingido', `Este empréstimo já foi renovado ${matchedLoan.renewalCount} de ${rule.maxRenewals} vezes.`])
      }
    } catch {
      setError(['Não foi possível buscar o exemplar', 'Verifique a conexão com os dados e tente novamente.'])
    } finally {
      setLoading(false)
    }
  }

  const renew = async () => {
    setSaving(true)
    setError(null)
    try {
      setSuccess(await window.authAPI.renewLoan({ inventoryCode: code.trim() }))
    } catch (cause) {
      // TODO(backend): expose renewal and notification scheduling outcomes separately for the partial-success state in print 5.
      setError(errorDetails(cause))
    } finally {
      setSaving(false)
    }
  }

  const clear = () => {
    setCode('')
    setCopy(null)
    setLoan(null)
    setError(null)
    setSuccess(null)
  }

  const proposedDate = loan && renewalDays !== null ? addDays(loan.dueDate, renewalDays) : null

  return <DashboardLayout><main className={pageContentClass}>
    <header className="mb-5">
      <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#315bbd]">Empréstimos</p>
      <h1 className={pageTitleClass}>Renovar exemplar</h1>
      <p className={pageDescriptionClass}>Estenda o prazo de devolução de um empréstimo em andamento.</p>
      <ol aria-label="Etapas" className="mt-4 flex items-center gap-3 text-[11px] text-[#718096]"><li className="flex items-center gap-2"><span className={`flex size-6 items-center justify-center rounded-full font-bold ${copy ? 'bg-[#e5f5ee] text-[#168254]' : 'bg-[#315bbd] text-white'}`}>{copy ? <CheckCircle2 className="size-4" /> : '1'}</span>Exemplar</li><span className="h-px w-7 bg-[#c6cedb]" /><li className="flex items-center gap-2"><span className={`flex size-6 items-center justify-center rounded-full font-bold ${success ? 'bg-[#e5f5ee] text-[#168254]' : loan ? 'bg-[#315bbd] text-white' : 'bg-[#e6e9ef] text-[#8792a5]'}`}>{success ? <CheckCircle2 className="size-4" /> : '2'}</span>Confirmação</li></ol>
    </header>

    {success ? <section aria-live="polite" className={pageCardClass}>
      <div className="flex items-start gap-3 rounded-lg border border-[#b9e6d0] bg-[#e5f5ee] p-4 text-[#096644]"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0" /><div><h2 className="text-sm font-bold">Renovação registrada</h2><p className="mt-1 text-xs">A nova data prevista de devolução já vale.</p></div></div>
      <h2 className="mt-5 text-sm font-bold text-[#19294c]">Resumo da renovação</h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2"><Detail label="Data de renovação">{new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(success.renewedAt))}</Detail><Detail label="Prazo da renovação">{renewalDays ?? '—'} dias corridos</Detail><Detail label="Data prevista anterior">{formatDate(success.previousDueDate)}</Detail><Detail label="Renovações">{success.renewalCount - 1} → {success.renewalCount} de {renewalsLimit ?? '—'}</Detail></dl>
      <div className="mt-4 rounded-lg border border-[#c7d5ff] bg-[#edf2ff] p-4"><p className="text-[10px] font-bold uppercase text-[#315bbd]">Nova data de devolução prevista</p><p className="mt-1 text-2xl font-bold text-[#19294c]">{formatDate(success.newDueDate)}</p></div>
      <div className="mt-5 flex justify-end gap-2"><button type="button" onClick={clear} className={pageSecondaryButtonClass}>Ver exemplar</button><button type="button" onClick={clear} className={pagePrimaryButtonClass}>Renovar outro exemplar</button></div>
    </section> : <>
      {error && <div role="alert" className={`mb-4 flex items-start gap-3 rounded-lg border p-4 ${error[0].startsWith('Não foi possível') || error[0].startsWith('Empréstimo em atraso') || error[0].startsWith('Leitor bloqueado') || error[0].startsWith('Limite') ? 'border-[#f1b7bd] bg-[#fff0f1] text-[#a52836]' : 'border-[#f1d5a8] bg-[#fff7e8] text-[#805000]'}`}><AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0" /><div><h2 className="text-sm font-bold">{error[0]}</h2><p className="mt-1 text-xs">{error[1]}</p></div></div>}
      <section className={pageCardClass}>
        <h2 className="mb-3 text-sm font-bold text-[#19294c]">Exemplar a renovar</h2>
        <form onSubmit={lookup} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className={`${pageLabelClass} flex-1`}><span>Código de tombo <span aria-hidden="true">*</span></span><input value={code} onChange={(event) => { setCode(event.target.value); setError(null) }} maxLength={40} autoComplete="off" placeholder="Digite ou leia o código de barras" className={pageFieldClass} required /></label>
          <button type="submit" disabled={loading || saving} className={pagePrimaryButtonClass}>{loading ? <LoaderCircle aria-hidden="true" className="mr-2 size-4 animate-spin" /> : <Search aria-hidden="true" className="mr-2 size-4" />}{loading ? 'Verificando...' : 'Verificar exemplar'}</button>
        </form>
      </section>

      {copy && <section className={`mt-4 ${pageCardClass}`}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div><h2 className="mb-3 text-sm font-bold text-[#19294c]">Exemplar</h2><dl className="grid grid-cols-2 gap-4"><Detail label="Código de tombo">{copy.inventoryCode}</Detail><Detail label="Livro">{copy.book.title}</Detail><Detail label="Localização">{copy.shelfLocation ?? 'Não informada'}</Detail><Detail label="Situação"><span className="rounded-full bg-[#fff0d1] px-3 py-1 text-[10px] font-semibold text-[#805000]">{copy.status === 'LOANED' ? 'Emprestado' : copy.status}</span></Detail></dl></div>
          {loan && <div><h2 className="mb-3 text-sm font-bold text-[#19294c]">Empréstimo</h2><dl className="grid grid-cols-2 gap-4"><Detail label="Leitor">{readerName(loan)} · {loan.student ? 'aluno' : 'professor'}</Detail><Detail label="Situação do empréstimo"><span className="rounded-full bg-[#e5f5ee] px-3 py-1 text-[10px] font-semibold text-[#168254]">No prazo</span></Detail><Detail label="Data do empréstimo">{formatDate(loan.loanDate)}</Detail><Detail label="Previsão de devolução">{formatDate(loan.dueDate)}</Detail><Detail label="Renovações">{loan.renewalCount} de {renewalsLimit ?? '—'}</Detail></dl></div>}
        </div>
      </section>}

      {loan && !error && proposedDate && <section className={`mt-4 ${pageCardClass}`}>
        <h2 className="text-sm font-bold text-[#19294c]">Resumo da renovação</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2"><Detail label="Data prevista atual">{formatDate(loan.dueDate)}</Detail><Detail label={`Prazo de renovação do tipo ${loan.student ? 'aluno' : 'professor'}`}>{renewalDays} dias corridos</Detail><Detail label="Renovações">{loan.renewalCount} → {loan.renewalCount + 1} de {renewalsLimit}</Detail><Detail label="Nova data de devolução prevista"><span className="text-base font-bold text-[#315bbd]">{formatDate(proposedDate)}</span></Detail></dl>
        <div className="mt-5 flex flex-col gap-3 border-t border-[#e6e9ef] pt-4 sm:flex-row sm:items-center"><p className="flex-1 text-xs text-[#718096]">A data do empréstimo e a situação do exemplar não mudam. Os avisos serão reagendados para a nova data.</p><button type="button" onClick={clear} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" disabled={saving} onClick={renew} className={pagePrimaryButtonClass}>{saving && <LoaderCircle aria-hidden="true" className="mr-2 size-4 animate-spin" />}{saving ? 'Registrando...' : 'Confirmar renovação'}</button></div>
      </section>}
      {!copy && !error && !loading && <section className={`mt-4 ${pageCardClass}`}><div className="flex min-h-48 flex-col items-center justify-center rounded-lg border border-dashed border-[#c6cedb] px-4 text-center"><span className="mb-3 flex size-11 items-center justify-center rounded-full bg-[#edf2ff] text-[#315bbd]"><Search aria-hidden="true" className="size-5" /></span><h2 className="text-sm font-bold text-[#19294c]">Aguardando código de tombo</h2><p className="mt-1 text-xs text-[#718096]">Leia o código de barras da etiqueta ou digite o código para localizar o empréstimo.</p></div></section>}
    </>}
  </main></DashboardLayout>
}
