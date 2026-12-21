import { useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AlertCircle, BookOpen, Check, CheckCircle2, LoaderCircle, Search } from 'lucide-react'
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
type CopyDetails = Awaited<ReturnType<typeof window.authAPI.getCopyDetails>>
type ReturnInput = { inventoryCode: string; conservationCondition?: Condition }
type ReturnResult = {
  loanId: string
  status: 'RETURNED'
  returnedAt: Date | string
  overdueDays: number
  penaltyDays: number
  copyStatus: 'AVAILABLE' | 'RESERVED'
}
type WaitlistEntry = Awaited<ReturnType<typeof window.authAPI.listBookWaitlist>>[number]
type ReturnSelection = { loan: Loan; copy: CopyDetails }
type CompletedReturn = { selection: ReturnSelection; result: ReturnResult; reservation: WaitlistEntry | null; reservationLookupFailed: boolean }
type SessionReturn = { id: string; time: string; inventoryCode: string; title: string; reader: string; status: string }
type Condition = 'NEW' | 'GOOD' | 'FAIR' | 'POOR'

const conditionLabels: Record<Condition, string> = { NEW: 'Novo', GOOD: 'Bom', FAIR: 'Regular', POOR: 'Ruim' }

function returnLoanViaIpc(input: ReturnInput) {
  // TODO(backend): returnLoan existe no preload, mas falta declarar o método em electron/electron-env.d.ts.
  const authApi = window.authAPI as typeof window.authAPI & { returnLoan: (value: ReturnInput) => Promise<ReturnResult> }
  return authApi.returnLoan(input)
}

function Stepper({ step, completed = false }: { step: 1 | 2; completed?: boolean }) {
  const stages = ['Exemplar', 'Confirmação']
  return <ol aria-label="Etapas da devolução" className="mb-4 flex items-center gap-2 text-[11px] font-semibold text-[#718096]">
    {stages.map((label, index) => {
      const number = (index + 1) as 1 | 2
      const done = completed || number < step
      const active = !completed && number === step
      return <li key={label} className="flex items-center gap-2">
        <span className={`flex size-6 items-center justify-center rounded-full ${done ? 'bg-[#e5f5ee] text-[#16804d]' : active ? 'bg-[#315bbd] text-white' : 'bg-[#e8ecf3] text-[#718096]'}`}>
          {done ? <Check aria-hidden="true" className="size-3.5" /> : number}
        </span>
        <span className={active ? 'text-[#19294c]' : undefined}>{label}</span>
        {index === 0 && <span aria-hidden="true" className="mx-1 h-px w-7 bg-[#c6cedb]" />}
      </li>
    })}
  </ol>
}

function localDate(value: Date | string) {
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), value.getDate())
  const [year, month, day] = value.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

function formatDate(value: Date | string) {
  return new Intl.DateTimeFormat('pt-BR').format(localDate(value))
}

function formatDateTime(value: Date | string) {
  const date = value instanceof Date ? value : new Date(value)
  return new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(date)
}

function overdueDays(dueDate: Date | string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.max(0, Math.floor((today.getTime() - localDate(dueDate).getTime()) / 86_400_000))
}

function readerName(loan: Loan) {
  return loan.student?.person.name ?? loan.professor?.person.name ?? 'Leitor'
}

function readerType(loan: Loan) {
  return loan.student ? 'aluno' : 'professor'
}

function readerRegistration(loan: Loan) {
  return loan.student?.registrationNumber ?? loan.professor?.registrationNumber ?? '—'
}

function waitlistReaderName(entry: WaitlistEntry) {
  return entry.student?.person.name ?? entry.professor?.person.name ?? 'Próximo leitor'
}

function returnErrorMessage(error: unknown) {
  const message = error instanceof Error ? error.message : String(error)
  if (message.includes('LOAN_NOT_IN_PROGRESS')) return 'Este empréstimo não está mais em andamento. Verifique o exemplar novamente.'
  if (message.includes('LOAN_COPY_NOT_FOUND')) return 'O exemplar não foi encontrado. Confira o código de tombo.'
  if (message.includes('LOAN_COPY_STATUS_INVALID')) return 'A situação do exemplar mudou. Verifique o código novamente.'
  if (message.includes('LOAN_INVENTORY_CODE_REQUIRED')) return 'Informe o código de tombo do exemplar devolvido.'
  return 'Não foi possível confirmar a devolução. Confira novamente o estado do exemplar antes de tentar outra vez.'
}

function Detail({ label, value }: { label: string; value: string }) {
  return <div className="min-w-0"><dt className="text-[9px] font-semibold uppercase tracking-[0.04em] text-[#718096]">{label}</dt><dd className="mt-1 break-words text-[11px] leading-4 text-[#19294c]">{value}</dd></div>
}

export default function ReceiveCopy() {
  const [inventoryCode, setInventoryCode] = useState('')
  const [checking, setChecking] = useState(false)
  const [validationError, setValidationError] = useState('')
  const [lookupError, setLookupError] = useState('')
  const [lookupErrorTone, setLookupErrorTone] = useState<'warning' | 'error'>('error')
  const [selection, setSelection] = useState<ReturnSelection | null>(null)
  const [condition, setCondition] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [returnError, setReturnError] = useState('')
  const [completed, setCompleted] = useState<CompletedReturn | null>(null)
  const [sessionReturns, setSessionReturns] = useState<SessionReturn[]>([])
  const [librarianName, setLibrarianName] = useState('Carregando...')

  useEffect(() => {
    let cancelled = false
    void window.authAPI.getSession().then((session) => {
      if (!cancelled) setLibrarianName(session?.user.name ?? 'Não disponível')
    }).catch(() => {
      if (!cancelled) setLibrarianName('Não disponível')
    })
    return () => { cancelled = true }
  }, [])

  async function submitCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLookupError('')
    setLookupErrorTone('error')
    setSelection(null)
    setCompleted(null)
    setReturnError('')
    const code = inventoryCode.trim()
    if (!code) {
      setValidationError('Informe o código de tombo do exemplar devolvido.')
      return
    }
    setValidationError('')
    setChecking(true)
    try {
      const [loans, copies] = await Promise.all([
        window.authAPI.searchOngoingLoans({ inventoryCode: code }),
        window.authAPI.searchCopies({ inventoryCode: code }),
      ])
      const loan = loans.find((item) => item.copy.inventoryCode === code)
      const copy = copies.find((item) => item.inventoryCode === code)
      if (!copy) {
        setLookupErrorTone('error')
        setLookupError('Não foi possível localizar este exemplar. Confira o código de tombo e tente novamente.')
        return
      }
      if (!loan) {
        setLookupErrorTone('warning')
        const status = copy.status === 'AVAILABLE' ? 'disponível' : copy.status === 'RESERVED' ? 'reservado' : copy.status.toLowerCase()
        setLookupError(`Este exemplar não tem empréstimo em andamento. Situação atual: ${status}. Só exemplares emprestados podem ser recebidos.`)
        return
      }
      const details = await window.authAPI.getCopyDetails(copy.id)
      setSelection({ loan, copy: details })
      setCondition('')
    } catch {
      setLookupErrorTone('error')
      setLookupError('Não foi possível verificar o exemplar. Tente novamente.')
    } finally {
      setChecking(false)
    }
  }

  async function confirmReturn() {
    if (!selection) return
    setConfirming(true)
    setReturnError('')
    try {
      const result = await returnLoanViaIpc({
        inventoryCode: selection.copy.inventoryCode,
        ...(condition ? { conservationCondition: condition as Condition } : {}),
      })
      let reservation: WaitlistEntry | null = null
      let reservationLookupFailed = false
      if (result.copyStatus === 'RESERVED') {
        try {
          const books = await window.authAPI.searchWaitlistBooks(selection.copy.book.isbn)
          const book = books.find((entry) => entry.isbn === selection.copy.book.isbn)
          if (!book) throw new Error('WAITLIST_BOOK_DETAILS_NOT_FOUND')
          const entries = await window.authAPI.listBookWaitlist(book.id)
          reservation = entries.find((entry) => entry.status === 'RESERVED' && entry.reservedCopyId === selection.copy.id) ?? null
          if (!reservation) reservationLookupFailed = true
        } catch {
          reservationLookupFailed = true
        }
      }
      const completedReturn = { selection, result, reservation, reservationLookupFailed }
      setCompleted(completedReturn)
      const reader = `${readerName(selection.loan)} · ${readerType(selection.loan)}`
      setSessionReturns((current) => [{
        id: result.loanId,
        time: formatDateTime(result.returnedAt),
        inventoryCode: selection.copy.inventoryCode,
        title: selection.copy.book.title,
        reader,
        status: result.copyStatus === 'RESERVED' ? 'reservado' : 'disponível',
      }, ...current])
    } catch (error) {
      setReturnError(returnErrorMessage(error))
    } finally {
      setConfirming(false)
    }
  }

  function receiveAnother() {
    setInventoryCode('')
    setValidationError('')
    setLookupError('')
    setSelection(null)
    setCondition('')
    setCompleted(null)
    setReturnError('')
  }

  const daysLate = selection ? overdueDays(selection.loan.dueDate) : 0
  const isComplete = Boolean(completed)

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-4">
      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Empréstimos</p>
      <h1 className={pageTitleClass}>Receber exemplar</h1>
      <p className={pageDescriptionClass}>Registre a devolução de uma cópia emprestada.</p>
    </header>

    <Stepper step={selection ? 2 : 1} completed={isComplete} />

    {!selection && <section className={pageCardClass}>
      <h2 className="mb-2 text-[13px] font-bold text-[#19294c]">Exemplar devolvido</h2>
      <form onSubmit={submitCode}>
        <label className={pageLabelClass}>
          <span>Código de tombo <span aria-hidden="true">*</span></span>
          <span className="flex flex-col gap-2 sm:flex-row">
            <input value={inventoryCode} onChange={(event) => { setInventoryCode(event.target.value); setValidationError(''); setLookupError(''); setLookupErrorTone('error') }} autoComplete="off" placeholder="Leia ou digite o código de tombo" disabled={checking} aria-invalid={Boolean(validationError)} aria-describedby={validationError ? 'inventory-code-error' : 'inventory-code-help'} className={`${pageFieldClass} min-w-0 flex-1`} />
            <button type="submit" disabled={checking} className={`${pagePrimaryButtonClass} shrink-0`}>
              {checking && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}
              {!checking && <Search aria-hidden="true" className="mr-2 size-3.5" />}
              {checking ? 'Verificando...' : 'Verificar exemplar'}
            </button>
          </span>
        </label>
        {validationError ? <p id="inventory-code-error" role="alert" className="mt-1 text-[10px] text-[#b42331]">{validationError}</p> : <p id="inventory-code-help" className="mt-1 text-[10px] text-[#718096]">Digite o código ou leia o código de barras com o leitor.</p>}
      </form>
    </section>}

    {lookupError && <section role="alert" className={`mt-3 rounded-[10px] border px-4 py-3 text-[11px] leading-[17px] ${lookupErrorTone === 'warning' ? 'border-[#ffd28a] bg-[#fff8eb] text-[#895313]' : 'border-[#ffc3c3] bg-[#fff5f5] text-[#9e2b2b]'}`}>{lookupError}</section>}

    {!selection && !lookupError && !sessionReturns.length && <section aria-live="polite" className={`mt-3 ${pageCardClass}`}>
      <div className="flex min-h-[180px] flex-col items-center justify-center rounded-[8px] border border-dashed border-[#c6cedb] px-4 text-center">
        <span className="mb-2 flex size-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><BookOpen aria-hidden="true" className="size-5" /></span>
        <h2 className="text-[12px] font-bold text-[#19294c]">Aguardando o código de tombo</h2>
        <p className="mt-1 max-w-[360px] text-[9px] leading-4 text-[#718096]">Leia o código de barras da etiqueta ou digite o código para localizar o empréstimo.</p>
      </div>
    </section>}

    {selection && !completed && <>
      <div className="grid gap-3 md:grid-cols-2">
        <section className={pageCardClass}>
          <h2 className="mb-3 text-[13px] font-bold text-[#19294c]">Exemplar</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            <Detail label="Código de tombo" value={selection.copy.inventoryCode} />
            <Detail label="Livro" value={selection.copy.book.title} />
            <Detail label="Localização" value={selection.copy.shelfLocation || '—'} />
            <Detail label="Situação" value="Emprestado" />
            <Detail label="Estado de conservação atual" value={selection.copy.conservationCondition ? conditionLabels[selection.copy.conservationCondition as Condition] ?? selection.copy.conservationCondition : 'Não informado'} />
          </dl>
        </section>
        <section className={pageCardClass}>
          <h2 className="mb-3 text-[13px] font-bold text-[#19294c]">Empréstimo</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3">
            <Detail label="Leitor" value={`${readerName(selection.loan)} · ${readerType(selection.loan)} · matrícula ${readerRegistration(selection.loan)}`} />
            <Detail label="Situação do empréstimo" value={daysLate > 0 ? `Em atraso · ${daysLate} ${daysLate === 1 ? 'dia' : 'dias'}` : 'No prazo'} />
            <Detail label="Data do empréstimo" value={formatDate(selection.loan.loanDate)} />
            <Detail label="Previsão de devolução" value={formatDate(selection.loan.dueDate)} />
          </dl>
        </section>
      </div>

      <section className={`mt-3 ${pageCardClass}`}>
        <h2 className="mb-3 text-[13px] font-bold text-[#19294c]">Resumo da devolução</h2>
        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_220px]">
          <dl className="space-y-3"><Detail label="Data da devolução" value={formatDateTime(new Date())} /><Detail label="Previsão de devolução" value={formatDate(selection.loan.dueDate)} /></dl>
          <label className={pageLabelClass}><span>Estado de conservação <span className="font-normal text-[#718096]">(opcional)</span></span><select value={condition} onChange={(event) => setCondition(event.target.value)} disabled={confirming} className={pageFieldClass}><option value="">Manter do cadastro ({selection.copy.conservationCondition ? conditionLabels[selection.copy.conservationCondition as Condition]?.toLowerCase() ?? selection.copy.conservationCondition.toLowerCase() : 'não informado'})</option><option value="NEW">Novo</option><option value="GOOD">Bom</option><option value="FAIR">Regular</option><option value="POOR">Ruim</option></select></label>
          {/* TODO(backend): os prints exibem multa em dinheiro; o contrato só calcula dias de bloqueio. */}
          <div className={`flex flex-col justify-center rounded-[10px] border px-4 py-3 ${daysLate > 0 ? 'border-[#f0b9bd] bg-[#fff4f4]' : 'border-[#cad8ff] bg-[#eef3ff]'}`}>
            <p className={`text-[9px] font-bold uppercase tracking-[0.05em] ${daysLate > 0 ? 'text-[#a52836]' : 'text-[#315bbd]'}`}>{daysLate > 0 ? `${daysLate} ${daysLate === 1 ? 'dia' : 'dias'} de atraso` : 'Devolução no prazo'}</p>
            <p className={`mt-1 text-[18px] font-bold leading-6 ${daysLate > 0 ? 'text-[#a52836]' : 'text-[#19294c]'}`}>{daysLate > 0 ? 'Penalidade será registrada' : 'Sem penalidade'}</p>
            <p className="mt-1 text-[9px] leading-4 text-[#718096]">{daysLate > 0 ? 'A API registrará os dias de bloqueio conforme a regra aplicada ao empréstimo.' : 'O exemplar ficará disponível, salvo reserva ativa na fila.'}</p>
          </div>
        </div>
        {returnError && <p role="alert" className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[10px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />{returnError}</p>}
        <div className="mt-4 flex flex-col-reverse items-center justify-between gap-3 border-t border-[#e6e9ef] pt-3 sm:flex-row">
          <p className="text-[10px] text-[#718096]">Ao confirmar, o empréstimo será encerrado na hora.</p>
          <div className="flex gap-2"><button type="button" disabled={confirming} onClick={receiveAnother} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" disabled={confirming} onClick={() => void confirmReturn()} className={pagePrimaryButtonClass}>{confirming && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{confirming ? 'Registrando...' : 'Confirmar recebimento'}</button></div>
        </div>
      </section>
    </>}

    {completed && <section aria-live="polite" className={pageCardClass}>
      <div className="mb-4 flex items-center gap-3 rounded-[8px] border border-[#a8e0bd] bg-[#f0faf4] px-4 py-3 text-[#176b3b]"><CheckCircle2 aria-hidden="true" className="size-5 shrink-0" /><div><h2 className="text-[13px] font-bold">Devolução registrada{completed.result.overdueDays > 0 ? ' com atraso' : ''}</h2><p className="text-[11px]">{completed.result.copyStatus === 'RESERVED' ? 'O exemplar não ficou disponível: foi reservado para a lista de espera.' : `O exemplar ${completed.selection.copy.inventoryCode} voltou a ficar disponível.`}</p></div></div>
      <dl className="grid gap-4 sm:grid-cols-3"><Detail label="Exemplar" value={`${completed.selection.copy.inventoryCode} · ${completed.selection.copy.book.title}`} /><Detail label="Leitor" value={`${readerName(completed.selection.loan)} · ${readerType(completed.selection.loan)}`} /><Detail label="Data da devolução" value={formatDateTime(completed.result.returnedAt)} /><Detail label="Situação do exemplar" value={completed.result.copyStatus === 'RESERVED' ? 'Reservado' : 'Disponível'} /><Detail label="Situação do empréstimo" value="Devolvido" /><Detail label="Registrado por" value={librarianName} />{completed.result.overdueDays > 0 && <Detail label="Atraso e bloqueio" value={`${completed.result.overdueDays} ${completed.result.overdueDays === 1 ? 'dia' : 'dias'} de atraso · ${completed.result.penaltyDays} ${completed.result.penaltyDays === 1 ? 'dia' : 'dias'} de bloqueio`} />}</dl>
      <p className="mt-3 text-[10px] text-[#718096]">Os avisos pendentes deste empréstimo foram cancelados.</p>
      {completed.result.overdueDays > 0 && <p className="mt-3 rounded-[8px] border border-[#ffd28a] bg-[#fff8eb] px-3 py-2 text-[10px] leading-4 text-[#895313]">A devolução regulariza o atraso, mas não desbloqueia o leitor. Faça o desbloqueio em Usuários &gt; Desbloquear usuários.</p>}
      {completed.result.copyStatus === 'RESERVED' && completed.reservation && <div className={`mt-3 rounded-[8px] border px-3 py-2 text-[10px] leading-4 ${completed.reservation.notificationStatus === 'UNDELIVERED' ? 'border-[#ffd28a] bg-[#fff8eb] text-[#895313]' : 'border-[#d9c5ff] bg-[#f7f1ff] text-[#6038a8]'}`}>
        <p className="font-bold">{completed.reservation.notificationStatus === 'UNDELIVERED' ? 'Não foi possível avisar o próximo da fila' : `Exemplar ${completed.selection.copy.inventoryCode} reservado para ${waitlistReaderName(completed.reservation)}`}</p>
        <p>{completed.reservation.notificationStatus === 'UNDELIVERED' ? 'A devolução está registrada. A notificação não entregue fica visível em Lista de espera.' : `${completed.reservation.position}º da fila${completed.reservation.pickupDeadline ? ` · prazo de retirada ${formatDateTime(completed.reservation.pickupDeadline)}` : ''} · ${completed.reservation.notificationStatus === 'SENT' ? 'aviso enviado por e-mail' : 'aviso pendente'}.`}</p>
      </div>}
      {completed.result.copyStatus === 'RESERVED' && completed.reservationLookupFailed && <p role="status" className="mt-3 text-[10px] text-[#718096]">A devolução foi registrada e o exemplar ficou reservado. Não foi possível carregar os detalhes da reserva.</p>}
      <div className="mt-4 flex justify-end border-t border-[#e6e9ef] pt-3"><Link to={`/copies/search/${completed.selection.copy.id}`} className={pageSecondaryButtonClass}>Ver exemplar</Link><button type="button" onClick={receiveAnother} className={`ml-2 ${pagePrimaryButtonClass}`}>Receber outro exemplar</button></div>
    </section>}

    {sessionReturns.length > 0 && <section className={`mt-3 ${pageCardClass}`}>
      <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[13px] font-bold text-[#19294c]">Recebidos nesta sessão</h2><span className="text-[10px] text-[#718096]">{sessionReturns.length} {sessionReturns.length === 1 ? 'exemplar' : 'exemplares'}</span></div>
      <div className="overflow-x-auto"><table className="w-full min-w-[600px] border-collapse text-left text-[10px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th className="px-3 py-2">Hora</th><th className="px-3 py-2">Tombo</th><th className="px-3 py-2">Livro</th><th className="px-3 py-2">Leitor</th><th className="px-3 py-2">Resultado</th></tr></thead><tbody>{sessionReturns.map((entry) => <tr key={entry.id} className="border-b border-[#e6e9ef] last:border-0"><td className="px-3 py-3">{entry.time}</td><td className="px-3 py-3 font-mono">{entry.inventoryCode}</td><td className="px-3 py-3">{entry.title}</td><td className="px-3 py-3">{entry.reader}</td><td className="px-3 py-3"><span className={`rounded-full px-3 py-1 text-[9px] font-semibold ${entry.status === 'reservado' ? 'bg-[#eee3ff] text-[#6038a8]' : 'bg-[#e5f5ee] text-[#16804d]'}`}>{entry.status}</span></td></tr>)}</tbody></table></div>
    </section>}
  </div></DashboardLayout>
}
