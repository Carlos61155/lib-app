import { useEffect, useState, type FormEvent } from 'react'
import { AlertCircle, ArrowLeft, BookOpen, Check, CheckCircle2, ChevronRight, CircleHelp, LoaderCircle, Search } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageDescriptionClass, pageFieldClass, pageLabelClass, pagePrimaryButtonClass, pageSecondaryButtonClass, pageTitleClass } from '@/lib/pageStyles'

type Reader = Awaited<ReturnType<typeof window.authAPI.searchUsers>>[number]
type Copy = Awaited<ReturnType<typeof window.authAPI.searchCopies>>[number]
type LoanRule = Awaited<ReturnType<typeof window.authAPI.listLoanRules>>[number]
type LoanResult = Awaited<ReturnType<typeof window.authAPI.createLoan>>
type Problem = 'blocked' | 'overdue' | 'limit' | 'unavailable' | 'notfound' | 'invalid' | ''

// TODO(backend): searchUsers não informa a quantidade de empréstimos ativos nem atrasados.
const mockLoanSituation = { ongoingLoans: 0, overdueLoans: 0 }
const labelClass = `${pageLabelClass} text-[11px]`

function getProblemFromError(error: unknown): Problem {
  const message = error instanceof Error ? error.message : String(error)
  if (message.includes('LOAN_READER_BLOCKED')) return 'blocked'
  if (message.includes('LOAN_READER_HAS_OVERDUE')) return 'overdue'
  if (message.includes('LOAN_LIMIT_REACHED')) return 'limit'
  if (message.includes('LOAN_COPY_UNAVAILABLE') || message.includes('LOAN_BOOK_INACTIVE')) return 'unavailable'
  if (message.includes('LOAN_COPY_NOT_FOUND')) return 'notfound'
  return ''
}

function formatDate(value: Date | string) {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR').format(date)
}

function predictedDueDate(days: number) {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + days)
  return formatDate(date)
}

function Stepper({ step, success = false }: { step: number; success?: boolean }) {
  const labels = ['Leitor', 'Exemplar', 'Confirmação']
  return <ol aria-label="Etapas do empréstimo" className="mb-4 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#718096]">
    {labels.map((label, index) => {
      const number = index + 1
      const done = success || number < step
      const active = !success && number === step
      return <li key={label} className="flex items-center gap-2">
        <span className={`flex size-6 items-center justify-center rounded-full ${done ? 'bg-[#dff4e9] text-[#16804d]' : active ? 'bg-[#315bbd] text-white' : 'bg-[#e8ecf3] text-[#718096]'}`}>{done ? <Check aria-hidden="true" className="size-3.5" /> : number}</span>
        <span className={active ? 'text-[#19294c]' : undefined}>{label}</span>
        {index < labels.length - 1 && <span aria-hidden="true" className="mx-1 h-px w-7 bg-[#d6dce7]" />}
      </li>
    })}
  </ol>
}

function Badge({ children, tone = 'green' }: { children: string; tone?: 'green' | 'red' | 'amber' }) {
  const tones = { green: 'bg-[#e1f4e9] text-[#16804d]', red: 'bg-[#fde3e3] text-[#bb3030]', amber: 'bg-[#fff0ce] text-[#9a6100]' }
  return <span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-bold ${tones[tone]}`}>{children}</span>
}

function Detail({ label, value, badge, tone = 'green' }: { label: string; value?: string; badge?: string; tone?: 'green' | 'red' | 'amber' }) {
  return <div className="min-w-0"><dt className="text-[9px] font-bold uppercase tracking-[0.04em] text-[#718096]">{label}</dt><dd className="mt-1 break-words text-[11px] leading-4 text-[#19294c]">{badge ? <Badge tone={tone}>{badge}</Badge> : value}</dd></div>
}

export default function BorrowCopy() {
  const [filters, setFilters] = useState({ name: '', registration: '', cpf: '' })
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; cpf?: string }>({})
  const [readers, setReaders] = useState<Reader[] | null>(null)
  const [selectedReader, setSelectedReader] = useState<Reader | null>(null)
  const [selectedRule, setSelectedRule] = useState<LoanRule | null>(null)
  const [step, setStep] = useState(1)
  const [code, setCode] = useState('')
  const [copy, setCopy] = useState<Copy | null>(null)
  const [problem, setProblem] = useState<Problem>('')
  const [loanResult, setLoanResult] = useState<LoanResult | null>(null)
  const [searching, setSearching] = useState(false)
  const [checkingCopy, setCheckingCopy] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [requestError, setRequestError] = useState('')
  const [librarianName, setLibrarianName] = useState('')

  useEffect(() => {
    let cancelled = false
    void window.authAPI.getSession().then((session) => {
      if (!cancelled && session) setLibrarianName(session.user.name)
    }).catch(() => undefined)
    return () => { cancelled = true }
  }, [])

  const updateFilter = (key: keyof typeof filters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }))
    setFieldErrors((current) => ({ ...current, [key]: undefined }))
  }

  async function searchReaders(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setRequestError('')
    const name = filters.name.trim()
    const registration = filters.registration.trim()
    const cpf = filters.cpf.replace(/\D/g, '')
    const errors: typeof fieldErrors = {}
    if (name && name.length < 2) errors.name = 'Informe ao menos 2 caracteres.'
    if (cpf && cpf.length !== 11) errors.cpf = 'Informe um CPF completo com 11 dígitos.'
    setFieldErrors(errors)
    if (Object.keys(errors).length) return
    if (!name && !registration && !cpf) {
      setReaders([])
      return
    }
    setSearching(true)
    setRequestError('')
    try {
      const found = await window.authAPI.searchUsers({
        ...(name ? { name } : {}),
        ...(registration ? { registrationNumber: registration } : {}),
        ...(cpf ? { cpf } : {}),
      })
      setReaders(found)
    } catch {
      setReaders(null)
      setRequestError('Não foi possível buscar leitores. Tente novamente.')
    } finally {
      setSearching(false)
    }
  }

  function clearSearch() {
    setFilters({ name: '', registration: '', cpf: '' })
    setFieldErrors({})
    setReaders(null)
    setRequestError('')
  }

  async function chooseReader(reader: Reader) {
    setSelectedReader(reader)
    setStep(2)
    setProblem(reader.status === 'BLOCKED' ? 'blocked' : '')
    setSelectedRule(null)
    setRequestError('')
    setCopy(null)
    setCode('')
    setLoanResult(null)
    try {
      const rules = await window.authAPI.listLoanRules()
      const rule = rules.find((item) => item.profile === reader.type) ?? null
      setSelectedRule(rule)
      if (reader.status === 'ACTIVE' && mockLoanSituation.overdueLoans > 0) setProblem('overdue')
      else if (reader.status === 'ACTIVE' && rule && mockLoanSituation.ongoingLoans >= rule.maxSimultaneousLoans) setProblem('limit')
    } catch {
      setSelectedRule(null)
      setRequestError('Não foi possível carregar as regras de empréstimo.')
    }
  }

  async function verifyCopy(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setProblem('')
    setCopy(null)
    if (!/^\d{6}$/.test(code)) { setProblem('invalid'); return }
    setCheckingCopy(true)
    setRequestError('')
    try {
      const matches = await window.authAPI.searchCopies({ inventoryCode: code })
      const found = matches.find((item) => item.inventoryCode === code)
      if (!found) { setProblem('notfound'); return }
      if (found.status !== 'AVAILABLE' || !found.book.isActive) { setProblem('unavailable'); return }
      setCopy(found)
      setStep(3)
    } catch {
      setRequestError('Não foi possível verificar o exemplar. Tente novamente.')
    } finally {
      setCheckingCopy(false)
    }
  }

  async function confirmLoan() {
    if (!selectedReader || !copy) return
    setConfirming(true)
    setProblem('')
    setRequestError('')
    try {
      const result = await window.authAPI.createLoan({
        readerId: selectedReader.id,
        readerType: selectedReader.type,
        inventoryCode: copy.inventoryCode,
      })
      setLoanResult(result)
    } catch (error) {
      const nextProblem = getProblemFromError(error)
      if (nextProblem) setProblem(nextProblem)
      else setRequestError('Não foi possível registrar o empréstimo. Tente novamente.')
    } finally {
      setConfirming(false)
    }
  }

  function newLoan() {
    setFilters({ name: '', registration: '', cpf: '' })
    setFieldErrors({})
    setReaders(null)
    setSelectedReader(null)
    setStep(1)
    setCode('')
    setCopy(null)
    setProblem('')
    setLoanResult(null)
    setSelectedRule(null)
    setRequestError('')
  }

  const dueDate = selectedRule ? predictedDueDate(selectedRule.loanPeriodDays) : '—'
  const readerTypeLabel = (type: Reader['type']) => type === 'STUDENT' ? 'aluno' : 'professor'
  const mockSituationBlocked = mockLoanSituation.overdueLoans > 0 || Boolean(selectedRule && mockLoanSituation.ongoingLoans >= selectedRule.maxSimultaneousLoans)
  const isConfirmed = Boolean(loanResult)
  const problemTitle = {
    blocked: 'Leitor bloqueado',
    overdue: 'Empréstimo não permitido',
    limit: 'Limite de empréstimos simultâneos atingido',
    unavailable: 'Exemplar indisponível para empréstimo',
    notfound: 'Exemplar não encontrado',
    invalid: 'Código de tombo inválido',
    '': '',
  }[problem]
  const problemDescription = {
    blocked: 'Este leitor está bloqueado e não pode receber novos empréstimos.',
    overdue: `O leitor tem ${mockLoanSituation.overdueLoans} empréstimo em atraso. Regularize a situação antes de tentar novamente.`,
    limit: `O leitor atingiu o limite de ${selectedRule?.maxSimultaneousLoans ?? '—'} empréstimos em andamento. Registre uma devolução antes de emprestar outro exemplar.`,
    unavailable: 'O exemplar localizado não está disponível para empréstimo. Confira a situação ou consulte outro exemplar.',
    notfound: 'Não encontramos um exemplar com esse código de tombo. Confira os dígitos e tente novamente.',
    invalid: 'Informe os 6 dígitos do código de tombo.',
    '': '',
  }[problem]

  return <DashboardLayout><div className={pageContentClass}>
    <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
      <div><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Empréstimos</p><h1 className={`mt-1 ${pageTitleClass}`}>Emprestar Exemplar</h1><p className={`mt-1 ${pageDescriptionClass}`}>Registre a saída de uma cópia para um aluno ou professor.</p></div>
      <span className="mb-1 inline-flex items-center gap-2 text-[10px] font-medium text-[#718096]"><span className="size-[7px] rounded-full bg-[#36a976]" />Dados atualizados em tempo real</span>
    </div>
    <Stepper step={step} success={isConfirmed} />

    {step === 1 && !isConfirmed && <>
      <form onSubmit={searchReaders} noValidate className={`${pageCardClass} lg:py-[22px]`}>
        <div className="mb-4 flex items-start gap-3"><span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#eef3ff] text-[#315bbd]"><Search aria-hidden="true" className="size-4" /></span><div><h2 className="text-[14px] font-bold leading-5 text-[#19294c]">Buscar leitor</h2><p className="text-[11px] leading-4 text-[#718096]">Informe o nome (mínimo de dois caracteres), a matrícula ou o CPF completo</p></div></div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <label className={labelClass}><span>Nome</span><input value={filters.name} onChange={(event) => updateFilter('name', event.target.value)} autoComplete="off" placeholder="Ex: Maria Oliveira" className={pageFieldClass} aria-invalid={Boolean(fieldErrors.name)} aria-describedby={fieldErrors.name ? 'borrow-name-error' : undefined} />{fieldErrors.name && <span id="borrow-name-error" role="alert" className="font-normal text-[#b42331]">{fieldErrors.name}</span>}</label>
          <label className={labelClass}><span>Matrícula</span><input value={filters.registration} onChange={(event) => updateFilter('registration', event.target.value.replace(/\D/g, '').slice(0, 40))} inputMode="numeric" autoComplete="off" placeholder="Ex: 2024104512" className={pageFieldClass} /></label>
          <label className={labelClass}><span>CPF</span><input value={filters.cpf} onChange={(event) => updateFilter('cpf', event.target.value.replace(/\D/g, '').slice(0, 11))} inputMode="numeric" autoComplete="off" placeholder="000.000.000-00" className={pageFieldClass} aria-invalid={Boolean(fieldErrors.cpf)} aria-describedby={fieldErrors.cpf ? 'borrow-cpf-error' : undefined} />{fieldErrors.cpf && <span id="borrow-cpf-error" role="alert" className="font-normal text-[#b42331]">{fieldErrors.cpf}</span>}</label>
        </div>
        <div className="mt-4 flex flex-col gap-3 border-t border-[#e6e9ef] pt-3 sm:flex-row sm:items-center"><p className="flex flex-1 items-center gap-2 text-[10px] text-[#718096]"><CircleHelp aria-hidden="true" className="size-3.5 shrink-0" />Você também pode apertar <kbd className="rounded-[4px] border border-[#dfe3ea] bg-[#f8f9fb] px-1.5 py-0.5 font-semibold text-[#52627f]">Enter</kbd> para buscar</p><div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" onClick={clearSearch} className={pageSecondaryButtonClass}>Limpar</button><button type="submit" disabled={searching} className={pagePrimaryButtonClass}>{searching ? <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" /> : <Search aria-hidden="true" className="mr-2 size-3.5" />}{searching ? 'Buscando...' : 'Buscar leitor'}</button></div></div>
      </form>
      <section aria-live="polite" className={`mt-3 ${pageCardClass} ${readers?.length === 0 ? 'border border-dashed border-[#c6cedb]' : ''}`}>
        {requestError && <p role="alert" className="mb-3 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[11px] text-[#a52836]">{requestError}</p>}
        {readers && readers.length > 0 ? <><h2 className="mb-3 text-[13px] font-bold text-[#19294c]">Leitores encontrados</h2><div className="overflow-x-auto"><table className="w-full min-w-[620px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#8792a5]"><th className="px-3 py-2.5">Nome</th><th className="px-3 py-2.5">Tipo</th><th className="px-3 py-2.5">Matrícula</th><th className="px-3 py-2.5">Situação</th><th className="px-3 py-2.5" /></tr></thead><tbody>{readers.map((reader) => <tr key={reader.id} className="border-b border-[#e6e9ef] last:border-0 hover:bg-[#fafbfe]"><td className="px-3 py-3 font-semibold text-[#19294c]">{reader.name}</td><td className="px-3 py-3">{readerTypeLabel(reader.type)}</td><td className="px-3 py-3">{reader.registrationNumber}</td><td className="px-3 py-3"><Badge tone={reader.status === 'ACTIVE' ? 'green' : 'red'}>{reader.status === 'ACTIVE' ? 'ativo' : 'bloqueado'}</Badge></td><td className="px-3 py-3 text-right"><button type="button" onClick={() => void chooseReader(reader)} className="inline-flex items-center gap-1 rounded px-1 py-1 text-[10px] font-semibold text-[#315bbd] hover:bg-[#eef3ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">selecionar <ChevronRight aria-hidden="true" className="size-3.5" /></button></td></tr>)}</tbody></table></div></>
          : readers ? <div className="flex min-h-[170px] flex-col items-center justify-center px-4 py-8 text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><Search aria-hidden="true" className="size-5" /></span><h2 className="text-[13px] font-bold text-[#19294c]">{filters.name || filters.registration || filters.cpf ? 'Nenhum leitor encontrado' : 'Informe um critério de busca'}</h2><p className="mt-1 max-w-[360px] text-[10px] leading-4 text-[#718096]">{filters.name || filters.registration || filters.cpf ? 'Nenhum leitor corresponde aos critérios informados. Revise os dados e tente novamente.' : 'Use nome, matrícula ou CPF completo para localizar um leitor.'}</p></div>
          : <div className="flex min-h-[170px] flex-col items-center justify-center px-4 py-8 text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><BookOpen aria-hidden="true" className="size-5" /></span><h2 className="text-[13px] font-bold text-[#19294c]">Comece buscando o leitor</h2><p className="mt-1 max-w-[360px] text-[10px] leading-4 text-[#718096]">Informe nome, matrícula ou CPF para localizar quem vai receber o exemplar.</p></div>}
      </section>
    </>}

    {selectedReader && step > 1 && !isConfirmed && <>
      <section className={pageCardClass}>
        <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[14px] font-bold text-[#19294c]">Leitor</h2><button type="button" onClick={() => { setStep(1); setSelectedReader(null); setProblem(''); setCopy(null) }} className={`${pageSecondaryButtonClass} inline-flex items-center gap-2`}><ArrowLeft aria-hidden="true" className="size-3.5" />Trocar leitor</button></div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4"><Detail label="Nome" value={selectedReader.name} /><Detail label="Tipo" value={readerTypeLabel(selectedReader.type)} /><Detail label="Matrícula" value={selectedReader.registrationNumber} /><Detail label="Situação" badge={selectedReader.status === 'ACTIVE' ? 'ativo' : 'bloqueado'} tone={selectedReader.status === 'ACTIVE' ? 'green' : 'red'} /><Detail label="Empréstimos em andamento" value={`${mockLoanSituation.ongoingLoans} de ${selectedRule?.maxSimultaneousLoans ?? '—'}`} /><Detail label="Em atraso" badge={mockLoanSituation.overdueLoans ? `${mockLoanSituation.overdueLoans} empréstimo em atraso` : 'nenhum'} tone={mockLoanSituation.overdueLoans ? 'red' : 'green'} /><Detail label="Para novo empréstimo" badge={selectedReader.status === 'ACTIVE' && !mockSituationBlocked ? 'apto' : 'não apto'} tone={selectedReader.status === 'ACTIVE' && !mockSituationBlocked ? 'green' : 'red'} /></dl>
      </section>
      {problem && <div role="alert" className={`mt-3 flex gap-3 rounded-[10px] border px-4 py-3 ${problem === 'limit' ? 'border-[#ffd28a] bg-[#fff8eb] text-[#895313]' : 'border-[#ffc3c3] bg-[#fff5f5] text-[#9e2b2b]'}`}><AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" /><div className="text-[11px] leading-[17px]"><h2 className="font-bold">{problemTitle}</h2><p className="mt-1">{problemDescription}</p></div></div>}
      <form onSubmit={verifyCopy} className={`mt-3 ${pageCardClass}`}>
        <h2 className="mb-3 text-[14px] font-bold text-[#19294c]">Exemplar</h2>
        {copy ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Detail label="Código de tombo" value={copy.inventoryCode} /><Detail label="Livro" value={copy.book.title} /><Detail label="Localização" value={copy.shelfLocation || '—'} /><Detail label="Situação" badge={copy.status === 'AVAILABLE' ? 'disponível' : 'indisponível'} tone={copy.status === 'AVAILABLE' ? 'green' : 'red'} /></div> : <><label className={labelClass}><span>Código de tombo</span><span className="flex flex-col gap-2 sm:flex-row"><input value={code} onChange={(event) => { setCode(event.target.value.replace(/\D/g, '').slice(0, 6)); setProblem(''); setRequestError('') }} inputMode="numeric" autoComplete="off" placeholder="Ex: 000208" disabled={selectedReader.status === 'BLOCKED' || mockSituationBlocked || !selectedRule || checkingCopy} className={pageFieldClass} aria-invalid={problem === 'invalid' || problem === 'unavailable' || problem === 'notfound'} /><button type="submit" disabled={selectedReader.status === 'BLOCKED' || mockSituationBlocked || !selectedRule || checkingCopy} className={`${pagePrimaryButtonClass} shrink-0`}>{checkingCopy && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{checkingCopy ? 'Verificando...' : 'Verificar exemplar'}</button></span></label><p className="mt-1 text-[10px] text-[#718096]">Digite o código e pressione Enter, ou leia o código de barras com o leitor.</p></>}
      </form>
      {requestError && <p role="alert" className="mt-3 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[11px] text-[#a52836]">{requestError}</p>}
      {copy && step === 3 && <section className={`mt-3 ${pageCardClass}`}><h2 className="mb-4 text-[14px] font-bold text-[#19294c]">Resumo do empréstimo</h2><div className="grid gap-4 sm:grid-cols-[1fr_1fr_220px]"><dl className="space-y-3"><Detail label="Leitor" value={`${selectedReader.name} · ${readerTypeLabel(selectedReader.type)}`} /><Detail label="Exemplar" value={`${copy.inventoryCode} · ${copy.book.title}`} /></dl><dl className="space-y-3"><Detail label="Data do empréstimo" value={formatDate(new Date())} /><Detail label={`Prazo do tipo ${readerTypeLabel(selectedReader.type)}`} value={`${selectedRule?.loanPeriodDays ?? '—'} dias`} /></dl><div className="flex flex-col items-center justify-center rounded-[12px] border border-[#cad8ff] bg-[#eef3ff] px-4 py-3 text-center"><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#315bbd]">Data prevista de devolução</p><p className="mt-1 text-[27px] font-bold leading-8 text-[#19294c]">{dueDate}</p></div></div><div className="mt-4 flex flex-col-reverse items-center justify-between gap-3 border-t border-[#e6e9ef] pt-3 sm:flex-row"><p className="text-[10px] text-[#718096]">O empréstimo será registrado na entrega física do exemplar ao leitor.</p><div className="flex gap-2"><button type="button" onClick={() => { setStep(2); setCopy(null); setCode('') }} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" onClick={confirmLoan} disabled={confirming} className={pagePrimaryButtonClass}>{confirming && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{confirming ? 'Registrando...' : 'Confirmar empréstimo'}</button></div></div></section>}
    </>}

    {isConfirmed && selectedReader && loanResult && <section aria-live="polite" className="space-y-3"><div role="status" className="flex items-center gap-3 rounded-[10px] border border-[#b4e5c7] bg-[#f0faf4] px-4 py-3 text-[#187343]"><CheckCircle2 aria-hidden="true" className="size-5 shrink-0" /><div><h2 className="text-[13px] font-bold">Empréstimo registrado com sucesso</h2><p className="mt-0.5 text-[11px]">O exemplar {loanResult.copy.inventoryCode} agora consta como emprestado.</p></div></div><article className={pageCardClass}><div className="grid gap-4 sm:grid-cols-[1fr_1fr_220px]"><dl className="space-y-3"><Detail label="Leitor" value={`${loanResult.reader.name} · ${readerTypeLabel(loanResult.reader.type)}`} /><Detail label="Exemplar" value={`${loanResult.copy.inventoryCode} · ${loanResult.copy.book.title}`} /><Detail label="Registrado por" value={librarianName || '—'} /></dl><dl className="space-y-3"><Detail label="Data do empréstimo" value={formatDate(loanResult.loanDate)} /><Detail label="Situação do exemplar" badge="emprestado" tone="amber" /><Detail label="Empréstimo" badge={loanResult.status === 'IN_PROGRESS' ? 'em andamento · no prazo' : loanResult.status} /></dl><div className="flex flex-col items-center justify-center rounded-[12px] border border-[#cad8ff] bg-[#eef3ff] px-4 py-3 text-center"><p className="text-[9px] font-bold uppercase tracking-[0.05em] text-[#315bbd]">Informe ao leitor: devolver até</p><p className="mt-1 text-[27px] font-bold leading-8 text-[#19294c]">{formatDate(loanResult.dueDate)}</p><p className="mt-1 text-[9px] text-[#718096]">O sistema não envia mensagens. Informe a data pessoalmente.</p></div></div><div className="mt-4 flex justify-end gap-2 border-t border-[#e6e9ef] pt-3"><button type="button" onClick={newLoan} className={pageSecondaryButtonClass}>Novo empréstimo</button><button type="button" onClick={newLoan} className={pagePrimaryButtonClass}>Concluir</button></div></article></section>}
  </div></DashboardLayout>
}
