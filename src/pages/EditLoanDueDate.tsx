import { useState, type FormEvent } from 'react'
import { AlertCircle, CalendarDays, CheckCircle2, ChevronLeft, ChevronRight, LoaderCircle, Search } from 'lucide-react'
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
type UpdateResult = Awaited<ReturnType<typeof window.authAPI.updateLoanDueDate>>

const reasonMinLength = 25
const reasonMaxLength = 100
const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

function dateKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function localDate(value: Date | string) {
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate())
  const [year, month, day] = value.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

function addMonths(date: Date, months: number) {
  const result = new Date(date.getFullYear(), date.getMonth(), 1)
  result.setMonth(result.getMonth() + months)
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate()
  result.setDate(Math.min(date.getDate(), lastDay))
  return result
}

function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat('pt-BR').format(localDate(value))
}

function formatLongDate(value: Date) {
  return new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' }).format(value)
}

function readerName(loan: Loan) {
  return loan.student?.person.name ?? loan.professor?.person.name ?? 'Leitor'
}

function readerRegistration(loan: Loan) {
  return loan.student?.registrationNumber ?? loan.professor?.registrationNumber ?? '—'
}

function apiErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error)
  if (message.includes('LOAN_NOT_IN_PROGRESS') || message.includes('LOAN_NOT_FOUND')) return 'Este empréstimo não está mais em andamento. Atualize a busca e selecione outro empréstimo.'
  if (message.includes('LOAN_DUE_DATE_BEFORE_TODAY')) return 'A nova data não pode ser anterior à data atual.'
  if (message.includes('LOAN_DUE_DATE_BEFORE_LOAN_DATE')) return 'A nova data não pode ser anterior à data do empréstimo.'
  if (message.includes('LOAN_DUE_DATE_LIMIT_EXCEEDED')) return 'A nova data ultrapassa o limite máximo permitido.'
  if (message.includes('LOAN_DUE_DATE_REASON_INVALID')) return 'Informe um motivo válido para a alteração.'
  return 'Não foi possível atualizar a data de devolução. Tente novamente.'
}

function Detail({ label, value }: { label: string; value: string | number }) {
  return <div className="min-w-0"><dt className="text-[9px] font-semibold uppercase tracking-[0.04em] text-[#718096]">{label}</dt><dd className="mt-1 break-words text-[11px] font-semibold leading-4 text-[#19294c]">{value}</dd></div>
}

function CalendarPicker({ value, minDate, maxDate, onChange }: {
  value: string
  minDate: Date
  maxDate: Date
  onChange: (value: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const date = value ? localDate(value) : minDate
    return new Date(date.getFullYear(), date.getMonth(), 1)
  })
  const firstDay = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1)
  const leadingDays = (firstDay.getDay() + 6) % 7
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate()
  const days = [...Array(leadingDays).fill(null), ...Array.from({ length: daysInMonth }, (_, index) => index + 1)]
  const minKey = dateKey(minDate)
  const maxKey = dateKey(maxDate)
  const minMonth = new Date(minDate.getFullYear(), minDate.getMonth(), 1)
  const maxMonth = new Date(maxDate.getFullYear(), maxDate.getMonth(), 1)

  return <div className="relative">
    <button type="button" aria-label="Escolher nova data de devolução" aria-expanded={open} onClick={() => setOpen((current) => !current)} className={`${pageFieldClass} flex items-center justify-between text-left font-normal`}>
      <span className={value ? 'font-medium text-[#19294c]' : 'text-[#8792a5]'}>{value ? formatDate(value) : 'dd/mm/aaaa'}</span>
      <CalendarDays aria-hidden="true" className="size-4 text-[#718096]" />
    </button>
    {open && <div role="dialog" aria-label="Seletor de calendário" className="absolute right-0 top-[46px] z-30 w-[280px] rounded-[10px] border border-[#dfe3ea] bg-white p-3 shadow-[0_12px_34px_rgba(24,43,82,0.16)]">
      <div className="mb-2 flex items-center justify-between">
        <button type="button" aria-label="Mês anterior" disabled={visibleMonth <= minMonth} onClick={() => setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() - 1, 1))} className="flex size-8 items-center justify-center rounded-md text-[#52627f] hover:bg-[#f1f4fa] disabled:opacity-35"><ChevronLeft aria-hidden="true" className="size-4" /></button>
        <p className="text-[12px] font-bold capitalize text-[#19294c]">{formatLongDate(visibleMonth)}</p>
        <button type="button" aria-label="Próximo mês" disabled={visibleMonth >= maxMonth} onClick={() => setVisibleMonth((current) => new Date(current.getFullYear(), current.getMonth() + 1, 1))} className="flex size-8 items-center justify-center rounded-md text-[#52627f] hover:bg-[#f1f4fa] disabled:opacity-35"><ChevronRight aria-hidden="true" className="size-4" /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">{weekdays.map((day) => <span key={day} className="py-1 text-[9px] font-semibold text-[#8792a5]">{day}</span>)}
        {days.map((day, index) => {
          if (day === null) return <span key={`blank-${index}`} />
          const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day)
          const key = dateKey(date)
          const disabled = key < minKey || key > maxKey
          const selected = key === value
          return <button key={key} type="button" disabled={disabled} aria-pressed={selected} onClick={() => { onChange(key); setOpen(false) }} className={`flex size-8 items-center justify-center rounded-full text-[10px] font-medium transition ${selected ? 'bg-[#315bbd] text-white' : disabled ? 'cursor-not-allowed text-[#c6cedb]' : 'text-[#52627f] hover:bg-[#eef3ff] hover:text-[#315bbd]'}`}>{day}</button>
        })}
      </div>
      <p className="mt-2 border-t border-[#e6e9ef] pt-2 text-[9px] text-[#718096]">Datas em cinza não estão disponíveis.</p>
    </div>}
  </div>
}

export default function EditLoanDueDate() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Loan[] | null>(null)
  const [selected, setSelected] = useState<Loan | null>(null)
  const [searching, setSearching] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [newDueDate, setNewDueDate] = useState('')
  const [reason, setReason] = useState('')
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [updated, setUpdated] = useState<UpdateResult | null>(null)
  const [completedLoan, setCompletedLoan] = useState<Loan | null>(null)

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const maxDate = addMonths(today, 3)
  const selectedLoanDate = selected ? localDate(selected.loanDate) : today
  const minDate = selectedLoanDate > today ? selectedLoanDate : today
  const oldDueDate = selected ? localDate(selected.dueDate) : today
  const isOverdue = Boolean(selected && oldDueDate < today)
  const dateError = newDueDate && (newDueDate < dateKey(minDate)
    ? 'A nova data não pode ser anterior à data atual nem à data do empréstimo.'
    : newDueDate > dateKey(maxDate) ? 'A nova data não pode ultrapassar o limite máximo de 3 meses a partir de hoje.' : '')
  const reasonError = reason.trim().length > 0 && reason.trim().length < reasonMinLength
    ? `Informe ao menos ${reasonMinLength} caracteres para o motivo.`
    : reason.length > reasonMaxLength ? `O motivo não pode ultrapassar ${reasonMaxLength} caracteres.` : ''

  const runSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const term = query.trim()
    setError('')
    setSelected(null)
    setNewDueDate('')
    setReason('')
    setUpdated(null)
    if (term.length < 2 || term.length > 120) {
      setResults(null)
      setError(term.length > 120 ? 'Use no máximo 120 caracteres para buscar um empréstimo.' : 'Informe pelo menos 2 caracteres para buscar um empréstimo.')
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

  const selectLoan = (loan: Loan) => {
    setSelected(loan)
    setNewDueDate('')
    setReason('')
    setError('')
  }

  const reviewChange = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!selected) return
    if (!newDueDate) {
      setError('Escolha a nova data de devolução.')
      return
    }
    if (dateError) {
      setError(dateError)
      return
    }
    if (reason.trim().length < reasonMinLength || reason.trim().length > reasonMaxLength) {
      setError(reasonError || `O motivo deve ter entre ${reasonMinLength} e ${reasonMaxLength} caracteres.`)
      return
    }
    if (newDueDate === dateKey(oldDueDate)) {
      setError('A nova data deve ser diferente da data de devolução vigente.')
      return
    }
    setError('')
    setConfirmOpen(true)
  }

  const confirmChange = async () => {
    if (!selected || !newDueDate) return
    setSaving(true)
    setError('')
    try {
      const result = await window.authAPI.updateLoanDueDate({ loanId: selected.id, newDueDate, reason: reason.trim() })
      setUpdated(result)
      setCompletedLoan(selected)
      setConfirmOpen(false)
      setSelected(null)
      setResults((current) => current?.filter((loan) => loan.id !== result.loanId) ?? current)
    } catch (saveError) {
      setError(apiErrorMessage(saveError))
      setConfirmOpen(false)
    } finally {
      setSaving(false)
    }
  }

  const clearSelection = () => {
    setSelected(null)
    setNewDueDate('')
    setReason('')
    setError('')
  }

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-4">
      <h1 className={pageTitleClass}>Editar data de devolução</h1>
      <p className={pageDescriptionClass}>Busque o empréstimo, escolha-o e informe a nova data e o motivo.</p>
    </header>

    {updated ? <section aria-live="polite" className={pageCardClass}>
      <div className="mb-4 flex items-center gap-3"><span className="flex size-9 items-center justify-center rounded-full bg-[#e5f5ee] text-[#168254]"><CheckCircle2 aria-hidden="true" className="size-5" /></span><div><h2 className="text-[14px] font-bold text-[#19294c]">Data de devolução atualizada</h2><p className="text-[10px] text-[#718096]">{completedLoan ? `${readerName(completedLoan)} · ${completedLoan.copy.book.title} · tombo ${completedLoan.copy.inventoryCode}` : 'Alteração concluída'} · {formatDate(updated.previousDueDate)} → {formatDate(updated.newDueDate)}</p></div></div>
      <p className="rounded-[8px] bg-[#e5f5ee] px-3 py-2 text-[10px] font-semibold text-[#096644]">A alteração foi registrada. Comunique a nova data ao leitor.</p>
      <div className="mt-4 rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] px-4 py-4 text-center"><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#52627f]">Nova data de devolução</p><p className="mt-1 text-[27px] font-bold leading-8 text-[#315bbd]">{formatDate(updated.newDueDate)}</p></div>
      <div className="mt-4 flex justify-end gap-2"><button type="button" onClick={() => { setUpdated(null); setQuery(''); setResults(null) }} className={pageSecondaryButtonClass}>Editar outro empréstimo</button><button type="button" onClick={() => { setUpdated(null); setQuery(''); setResults(null) }} className={pagePrimaryButtonClass}>Concluir</button></div>
    </section> : <>
      <section className={pageCardClass}>
        <form onSubmit={runSearch}>
          <label className={pageLabelClass}><span>Buscar empréstimo em andamento</span><span className="flex gap-2"><span className="relative min-w-0 flex-1"><Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8792a5]" /><input value={query} onChange={(event) => setQuery(event.target.value)} maxLength={120} autoComplete="off" placeholder="Nome ou matrícula do usuário, título do livro ou código de tombo" className={`${pageFieldClass} pl-9`} /></span><button type="submit" disabled={searching} className={pagePrimaryButtonClass}>{searching ? <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" /> : <Search aria-hidden="true" className="mr-2 size-3.5" />}{searching ? 'Buscando...' : 'Buscar'}</button></span></label>
        </form>
        {error && !selected && <p role="alert" className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[10px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />{error}</p>}
      </section>

      {selected ? <>
        <section className={`mt-3 ${pageCardClass}`}>
          <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[13px] font-bold text-[#19294c]">Empréstimo selecionado</h2><button type="button" onClick={clearSelection} className={pageSecondaryButtonClass}>Trocar empréstimo</button></div>
          <dl className="grid grid-cols-2 gap-x-5 gap-y-4 md:grid-cols-3"><Detail label="Usuário" value={`${readerName(selected)} · ${readerRegistration(selected)}`} /><Detail label="Livro" value={selected.copy.book.title} /><Detail label="Código de tombo" value={selected.copy.inventoryCode} /><Detail label="Data do empréstimo" value={formatDate(selected.loanDate)} /><Detail label="Renovações já realizadas" value={selected.renewalCount} /><Detail label="Edição manual" value="Não consome renovação" /></dl>
        </section>

        <section className={`mt-3 ${pageCardClass}`}>
          {error && <p role="alert" className="mb-3 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[10px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />{error}</p>}
          <form onSubmit={reviewChange} noValidate>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={pageLabelClass}><span>Data de devolução vigente</span><span className="flex h-[42px] items-center justify-between rounded-[8px] border border-[#e1e5ec] bg-[#f7f8fa] px-3 text-[12px] font-semibold text-[#52627f]"><span>{formatDate(selected.dueDate)}</span><span className={`rounded-full px-2 py-1 text-[9px] font-semibold ${isOverdue ? 'bg-[#fdebec] text-[#b42331]' : 'bg-[#e5f5ee] text-[#096644]'}`}>{isOverdue ? 'Em atraso' : 'No prazo'}</span></span></label>
              <label className={pageLabelClass}><span>Nova data de devolução <span aria-hidden="true">*</span></span><CalendarPicker value={newDueDate} minDate={minDate} maxDate={maxDate} onChange={(value) => { setNewDueDate(value); setError('') }} />{dateError && <span role="alert" className="text-[10px] font-normal text-[#b42331]">{dateError}</span>}</label>
            </div>
            <label className={`${pageLabelClass} mt-3`}><span>Motivo da alteração <span aria-hidden="true">*</span></span><textarea value={reason} onChange={(event) => { if (event.target.value.length <= reasonMaxLength) setReason(event.target.value); setError('') }} rows={3} maxLength={reasonMaxLength} placeholder="Explique por que a data está sendo alterada" className="w-full resize-y rounded-[8px] border border-[#c6cedb] bg-white px-[10px] py-2 text-[12px] font-medium text-[#19294c] placeholder:font-normal placeholder:text-[#8792a5] outline-none transition focus:border-[#315bbd] focus:ring-2 focus:ring-[#315bbd]/20 aria-[invalid=true]:border-[#c43d4b]" aria-invalid={Boolean(reasonError)} />
              <span className={`flex justify-between text-[9px] font-normal ${reasonError ? 'text-[#b42331]' : 'text-[#8792a5]'}`}><span>{reasonError || `Mínimo de ${reasonMinLength} caracteres`}</span><span>{reason.length}/{reasonMaxLength}</span></span>
            </label>
            <div className="mt-3 flex flex-col gap-3 border-t border-[#e6e9ef] pt-3 sm:flex-row sm:items-center"><p className="flex-1 text-[9px] text-[#718096]">Comunique a nova data ao leitor.</p><div className="flex justify-end gap-2"><button type="button" onClick={clearSelection} className={pageSecondaryButtonClass}>Cancelar</button><button type="submit" disabled={!newDueDate || Boolean(dateError || reasonError) || saving} className={pagePrimaryButtonClass}>{saving && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}Revisar alteração</button></div></div>
          </form>
        </section>
      </> : results !== null ? <section aria-live="polite" className={`mt-3 ${pageCardClass}`}>
        {results.length ? <><h2 className="mb-3 text-[13px] font-bold text-[#19294c]">{results.length} {results.length === 1 ? 'empréstimo encontrado' : 'empréstimos encontrados'}</h2><div className="overflow-x-auto"><table className="w-full min-w-[700px] border-collapse text-left text-[10px] text-[#52627f]"><thead><tr className="border-y border-[#dfe3ea] bg-[#f7f9fc] text-[9px] font-semibold uppercase text-[#718096]"><th className="px-3 py-2">Usuário</th><th className="px-3 py-2">Livro</th><th className="px-3 py-2">Tombo</th><th className="px-3 py-2">Devolução</th><th className="px-3 py-2">Situação</th><th className="px-3 py-2 text-right">Ação</th></tr></thead><tbody>{results.map((loan) => { const late = localDate(loan.dueDate) < today; return <tr key={loan.id} className="border-b border-[#e6e9ef] last:border-0 hover:bg-[#fafbfe]"><td className="px-3 py-3 font-semibold text-[#19294c]">{readerName(loan)}<span className="mt-0.5 block text-[9px] font-normal text-[#718096]">Matrícula {readerRegistration(loan)}</span></td><td className="px-3 py-3">{loan.copy.book.title}</td><td className="px-3 py-3 font-mono">{loan.copy.inventoryCode}</td><td className="px-3 py-3">{formatDate(loan.dueDate)}</td><td className="px-3 py-3"><span className={`whitespace-nowrap rounded-full px-2 py-1 text-[9px] font-semibold ${late ? 'bg-[#fdebec] text-[#b42331]' : 'bg-[#e5f5ee] text-[#096644]'}`}>{late ? 'Em atraso' : 'No prazo'}</span></td><td className="px-3 py-3 text-right"><button type="button" onClick={() => selectLoan(loan)} className="inline-flex h-[30px] items-center justify-center rounded-[7px] border border-[#c6cedb] bg-white px-3 text-[9px] font-semibold text-[#315bbd] transition hover:border-[#315bbd] hover:bg-[#eef3ff]">Selecionar</button></td></tr> })}</tbody></table></div></>
          : <div className="flex min-h-[130px] flex-col items-center justify-center px-4 py-6 text-center"><p className="text-[12px] font-bold text-[#19294c]">Nenhum empréstimo em andamento</p><p className="mt-1 text-[10px] text-[#718096]">Não há empréstimos em andamento para editar informações.</p></div>}
      </section> : <section className={`mt-3 ${pageCardClass}`}><div className="flex min-h-[110px] items-center justify-center rounded-[8px] border border-dashed border-[#c6cedb] px-4 text-center text-[10px] text-[#718096]">Busque um empréstimo para editar a data de devolução.</div></section>}
    </>}

    {confirmOpen && selected && <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#101828]/45 px-4 py-6" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) setConfirmOpen(false) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="edit-due-date-confirm-title" className="my-auto w-full max-w-[560px] rounded-[10px] bg-white p-5 shadow-[0_16px_50px_rgba(16,24,40,0.24)] sm:p-7">
        <h2 id="edit-due-date-confirm-title" className="text-[16px] font-bold leading-6 text-[#19294c]">Confirmar alteração</h2>
        <p className="mt-1 text-[10px] text-[#718096]">{readerName(selected)} · {selected.copy.book.title} · tombo {selected.copy.inventoryCode}</p>
        <dl className="mt-4 grid gap-3 sm:grid-cols-2"><Detail label="Data anterior" value={formatDate(selected.dueDate)} /><Detail label="Nova data" value={formatDate(newDueDate)} /></dl>
        <div className="mt-3"><Detail label="Motivo" value={reason.trim()} /></div>
        <p className="mt-3 rounded-[8px] bg-[#edf2ff] px-3 py-2 text-[9px] leading-4 text-[#365a7e]">Esta edição não consome renovação. Comunique a nova data ao leitor.</p>
        {error && <p role="alert" className="mt-3 text-[10px] text-[#b42331]">{error}</p>}
        <div className="mt-4 flex justify-end gap-2"><button type="button" disabled={saving} onClick={() => setConfirmOpen(false)} className={pageSecondaryButtonClass}>Voltar e revisar</button><button type="button" disabled={saving} onClick={confirmChange} className={pagePrimaryButtonClass}>{saving && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{saving ? 'Salvando...' : 'Confirmar e salvar'}</button></div>
      </section>
    </div>}
  </div></DashboardLayout>
}
