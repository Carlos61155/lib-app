import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AlertCircle, Search, BookOpen, LoaderCircle, ChevronRight, CheckCircle2 } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageDescriptionClass, pageFieldClass, pageLabelClass, pageTitleClass } from '@/lib/pageStyles'

type Filters = { name: string; registrationNumber: string; cpf: string }
type Reader = { id: string; name: string; type: 'STUDENT' | 'PROFESSOR'; registrationNumber: string; blockedAt: Date | string | null }
type UnlockResult = { id: string; blockedAt: Date | string; unlockedAt: Date | string; reader: { id: string; name: string; type: Reader['type'] } }
type ReaderUnlockApi = {
  searchBlockedReaders: (filters: { name?: string; registrationNumber?: string; cpf?: string }) => Promise<Reader[]>
  unlockReader: (input: { readerId: string; readerType: Reader['type'] }) => Promise<UnlockResult>
}
const readerUnlockApi = window.authAPI as typeof window.authAPI & ReaderUnlockApi
const empty: Filters = { name: '', registrationNumber: '', cpf: '' }

export default function UnlockUsers() {
  const cpfInputRef = useRef<HTMLInputElement>(null)
  const searchRequestId = useRef(0)
  const [filters, setFilters] = useState(empty)
  const [readers, setReaders] = useState<Reader[] | null>(null)
  const [selectedReaderId, setSelectedReaderId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; cpf?: string }>({})
  const [loading, setLoading] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const [confirmLoading, setConfirmLoading] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [overdueBlocked, setOverdueBlocked] = useState(false)
  const [unlockResult, setUnlockResult] = useState<UnlockResult | null>(null)
  const [librarianName, setLibrarianName] = useState('Bibliotecário')
  const selectedReader = readers?.find(reader => `${reader.type}-${reader.id}` === selectedReaderId)
  const currentStep = unlockResult ? 4 : overdueBlocked ? 2 : confirming ? 3 : selectedReader ? 2 : 1

  useEffect(() => {
    let cancelled = false
    void window.authAPI.getSession().then(session => {
      if (!cancelled && session?.user?.name) setLibrarianName(session.user.name)
    }).catch(() => undefined)
    return () => { cancelled = true }
  }, [])

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const requestId = ++searchRequestId.current
    const name = filters.name.trim()
    const registrationNumber = filters.registrationNumber.trim()
    const cpf = filters.cpf.replace(/\D/g, '')
    setSelectedReaderId(null)
    setConfirming(false)
    setUnlocked(false)
    setUnlockResult(null)
    setOverdueBlocked(false)
    setConfirmMessage('')
    if (!name && !registrationNumber && !cpf) {
      setLoading(false)
      setFieldErrors({})
      setError('')
      setReaders(null)
      return
    }
    const nextFieldErrors = {
      ...(name && name.length < 2 ? { name: 'Informe ao menos 2 caracteres' } : {}),
      ...(cpf && cpf.length !== 11 ? { cpf: 'CPF incompleto, informe o valor completo' } : {}),
    }
    if (Object.keys(nextFieldErrors).length) {
      setLoading(false)
      setFieldErrors(nextFieldErrors)
      setError('')
      setReaders(null)
      return
    }
    setFieldErrors({})
    setLoading(true)
    setError('')
    try {
      const result = await readerUnlockApi.searchBlockedReaders({
        ...(name ? { name } : {}),
        ...(registrationNumber ? { registrationNumber } : {}),
        ...(cpf ? { cpf } : {}),
      })
      if (requestId === searchRequestId.current) setReaders(result)
    } catch {
      if (requestId === searchRequestId.current) {
        setReaders(null)
        setError('Não foi possível buscar leitores bloqueados. Tente novamente.')
      }
    } finally {
      if (requestId === searchRequestId.current) setLoading(false)
    }
  }

  function clear() { searchRequestId.current += 1; setLoading(false); setFilters(empty); setReaders(null); setSelectedReaderId(null); setError(''); setFieldErrors({}); setConfirming(false); setConfirmMessage(''); setUnlocked(false); setUnlockResult(null); setOverdueBlocked(false) }

  async function confirmUnlock() {
    if (!selectedReader) return
    setConfirmLoading(true)
    setConfirmMessage('')
    setOverdueBlocked(false)
    try {
      const result = await readerUnlockApi.unlockReader({ readerId: selectedReader.id, readerType: selectedReader.type })
      setUnlockResult(result)
      setUnlocked(true)
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : String(reason)
      setOverdueBlocked(message.includes('UNLOCK_READER_HAS_OVERDUE'))
      setConfirmMessage(message.includes('UNLOCK_READER_HAS_OVERDUE')
        ? 'O desbloqueio não é permitido: o leitor ainda tem empréstimo em atraso.'
        : 'Não foi possível desbloquear o leitor. Ele permanece bloqueado; tente novamente.')
    } finally {
      setConfirmLoading(false)
    }
  }

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-5 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Usuários</p><h1 className={`mt-1 ${pageTitleClass}`}>Desbloquear Usuário</h1><p className={`mt-1 ${pageDescriptionClass}`}>Devolva o direito de empréstimo a um leitor que regularizou seus atrasos.</p></div><p className="mb-0.5 hidden shrink-0 items-center gap-1.5 text-[9px] text-[#718096] sm:flex"><span aria-hidden="true" className="size-1.5 rounded-[1px] bg-[#6cc79a]"/>Dados atualizados em tempo real</p></header>
    <nav aria-label="Progresso do desbloqueio" className="mb-5"><ol className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] text-[#718096]">{['Leitor','Bloqueio','Confirmação'].map((label,index)=>{const step=index+1;const complete=currentStep>step;const active=currentStep===step;return <li key={label} className="flex items-center gap-2"><span aria-current={active?'step':undefined} className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${complete?'bg-[#dff4e8] text-[#168254]':active?'bg-[#315bbd] text-white':'bg-[#e6e9ef] text-[#8792a5]'}`}>{complete?'✓':step}</span><span className={complete||active?'font-semibold text-[#52627f]':''}>{label}</span>{step<3&&<span aria-hidden="true" className="h-px w-8 bg-[#c6cedb]"/>}</li>})}</ol></nav>
    {!selectedReader && <form onSubmit={search} noValidate className={pageCardClass}>
      <div className="mb-4 flex items-start gap-3"><span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#eef3ff] text-[#315bbd]"><Search aria-hidden="true" className="size-4"/></span><div><h2 className="text-[14px] font-bold leading-5 text-[#19294c]">Buscar leitor bloqueado</h2><p className="text-[11px] leading-4 text-[#718096]">Informe o nome (mínimo de 2 caracteres), a matrícula ou o CPF completo. Somente leitores bloqueados são listados.</p></div></div>
      {error && <p role="alert" className="mb-3 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[11px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0"/>{error}</p>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {([['name','Nome','Ex: Maria Oliveira'],['registrationNumber','Matrícula','Ex: 2022981667'],['cpf','CPF','000.000.000-00']] as const).map(([key,label,placeholder]) => {
          const fieldError = key === 'name' || key === 'cpf' ? fieldErrors[key] : undefined
          const errorId = fieldError ? `${key}-error` : undefined
          return <label key={key} className={pageLabelClass}><span>{label}</span><input ref={key==='cpf'?cpfInputRef:undefined} className={pageFieldClass} value={filters[key]} onChange={e=>{const raw=e.currentTarget.value;const caret=e.currentTarget.selectionStart??raw.length;const digitsBeforeCaret=raw.slice(0,caret).replace(/\D/g,'').length;const formatted=key==='cpf'?formatCpf(raw):raw;setFilters(v=>({...v,[key]:formatted}));if(key==='cpf')requestAnimationFrame(()=>{const input=cpfInputRef.current;if(!input)return;let digits=0;let position=0;while(position<formatted.length&&digits<digitsBeforeCaret){if(/\d/.test(formatted[position]))digits++;position++}input.setSelectionRange(position,position)});if(key==='name'||key==='cpf')setFieldErrors(v=>({...v,[key]:undefined}))}} placeholder={placeholder} inputMode={key==='cpf'?'numeric':undefined} autoComplete="off" aria-invalid={Boolean(fieldError)} aria-describedby={errorId}/>{fieldError&&<span id={errorId} className="text-[10px] font-medium leading-4 text-[#c43d4b]" role="alert">{fieldError}</span>}</label>
        })}
      </div>
      <div className="mt-4 flex justify-end border-t border-[#e6e9ef] pt-3"><div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" onClick={clear} className="h-[38px] rounded-[8px] border border-[#c6cedb] bg-white px-4 text-[11px] font-semibold text-[#19294c] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Limpar</button><button type="submit" disabled={loading} className="inline-flex h-[38px] items-center justify-center gap-2 rounded-[8px] bg-[#315bbd] px-4 text-[11px] font-semibold text-white transition hover:bg-[#294fa9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30 disabled:cursor-wait disabled:opacity-65">{loading?<LoaderCircle aria-hidden="true" className="size-3.5 animate-spin"/>:<Search aria-hidden="true" className="size-3.5"/>}Buscar Leitor</button></div></div>
      <p className="mt-2 text-[10px] text-[#718096]">Você também pode apertar <kbd className="rounded border border-[#c6cedb] bg-[#f7f9fc] px-1.5 py-0.5 font-semibold">Enter</kbd> para buscar</p>
    </form>}
    {unlockResult ? <section aria-live="polite" aria-labelledby="unlock-success-heading" className="space-y-3">
      <div role="status" className="rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-4 py-3"><div className="flex items-start gap-3 text-[#147449]"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0"/><div><h2 id="unlock-success-heading" className="text-[13px] font-bold">Leitor desbloqueado com sucesso</h2><p className="mt-1 text-[11px]">{unlockResult.reader.name} agora está ativo e pode realizar empréstimos e renovações.</p></div></div></div>
      <article className={pageCardClass}><dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-3"><div><Detail label="Leitor" value={`${unlockResult.reader.name} · ${unlockResult.reader.type==='STUDENT'?'aluno':'professor'}`}/><div className="mt-3"><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#e5f5ee] px-3 py-1 text-[10px] font-semibold text-[#096644]">ativo</span></dd></div></div><div><Detail label="Desbloqueado por" value={librarianName}/><div className="mt-3"><Detail label="Data e hora" value={formatDateTime(unlockResult.unlockedAt)}/></div></div><div><Detail label="Bloqueio encerrado" value={`${formatDate(unlockResult.blockedAt)} a ${formatDate(unlockResult.unlockedAt)}`}/><div className="mt-3"><Detail label="Histórico" value="Mantido no registro do leitor"/></div></div></dl><div className="mt-4 flex justify-end border-t border-[#dfe3ea] pt-3"><button type="button" onClick={clear} className="h-[38px] rounded-[8px] bg-[#315bbd] px-4 text-[11px] font-semibold text-white transition hover:bg-[#294fa9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Desbloquear outro leitor</button></div></article>
    </section> : selectedReader ? overdueBlocked ? <section aria-live="polite" className="space-y-3">
      <article className={pageCardClass}><div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[14px] font-bold text-[#19294c]">Leitor</h2><button type="button" onClick={()=>{setOverdueBlocked(false);setConfirmMessage('');setConfirming(false);setSelectedReaderId(null)}} className="h-[34px] rounded-[8px] border border-[#c6cedb] bg-white px-3 text-[10px] font-semibold text-[#315bbd] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Trocar leitor</button></div><dl className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Detail label="Nome" value={selectedReader.name}/><Detail label="Tipo" value={selectedReader.type==='STUDENT'?'aluno':'professor'}/><Detail label="Matrícula" value={selectedReader.registrationNumber}/><div><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#fdebec] px-3 py-1 text-[10px] font-semibold text-[#b42331]">bloqueado</span></dd></div></dl></article>
      <div role="alert" className="rounded-[10px] border border-[#f3b6b6] bg-[#fff5f5] px-4 py-3 text-[#a52828]"><div className="flex items-start gap-3"><AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0"/><div><h2 className="text-[12px] font-bold">Desbloqueio não permitido</h2><p className="mt-1 text-[11px]">O leitor ainda tem um empréstimo em atraso.</p><p className="mt-1 text-[11px]"><strong>O que fazer:</strong> registre a devolução do exemplar ou edite a data prevista para uma data futura. Depois, volte aqui e tente desbloquear novamente.</p></div></div></div>
      <article className={pageCardClass}><div className="mb-3 flex items-center justify-between gap-3"><h2 id="overdue-loans-heading" className="text-[14px] font-bold text-[#19294c]">Empréstimos em atraso</h2><span className="text-[10px] font-semibold text-[#718096]">Detalhes indisponíveis</span></div><div className="overflow-x-auto"><table aria-labelledby="overdue-loans-heading" className="w-full min-w-[560px] border-collapse text-left text-[10px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2">Código de tombo</th><th scope="col" className="px-3 py-2">Livro</th><th scope="col" className="px-3 py-2">Previsão de devolução</th><th scope="col" className="px-3 py-2">Atraso</th></tr></thead><tbody><tr><td colSpan={4} className="px-3 py-4 text-center text-[10px] text-[#718096]">O servidor confirmou um atraso, mas não retornou os dados do empréstimo.</td></tr></tbody></table></div></article>
      <article className={pageCardClass}><h2 className="mb-3 text-[14px] font-bold text-[#19294c]">Bloqueio atual</h2><dl className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Detail label="Data do bloqueio" value={formatDate(selectedReader.blockedAt)}/><Detail label="Motivo do bloqueio" value="Não retornado pela API"/><Detail label="Atrasos atuais" value="Confirmado pelo servidor; detalhes não retornados"/></dl><div className="mt-4 flex items-center justify-between gap-3 border-t border-[#e6e9ef] pt-3"><button type="button" onClick={()=>{setOverdueBlocked(false);setConfirmMessage('');setConfirming(true)}} className="h-[38px] rounded-[8px] border border-[#c6cedb] bg-white px-4 text-[11px] font-semibold text-[#315bbd] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Voltar</button><button type="button" disabled title="Resolva o empréstimo em atraso antes de tentar novamente" className="h-[38px] rounded-[8px] bg-[#315bbd] px-5 text-[11px] font-semibold text-white opacity-60">Desbloquear</button></div></article>
      {/* TODO(backend): retornar empréstimos em atraso como inventoryCode, title, dueDate e overdueDays. */}
    </section> : confirming ? <section aria-live="polite" aria-busy={confirmLoading} className="space-y-3">
      {confirmMessage && <div role="alert" className="rounded-[10px] border border-[#f1c4c8] bg-[#fff5f5] px-4 py-3 text-[#a52836]"><div className="flex items-start gap-3"><AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0"/><div><h2 className="text-[12px] font-bold">{confirmMessage.includes('empréstimo em atraso')?'Desbloqueio não permitido':'Não foi possível desbloquear o leitor'}</h2><p className="mt-1 text-[11px] leading-4">{confirmMessage.includes('empréstimo em atraso')?confirmMessage:'Ocorreu um erro ao gravar. O leitor permanece bloqueado e nenhum dado foi alterado. Tente novamente em instantes.'}</p></div></div></div>}
      {unlocked && <div role="status" className="rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-4 py-3 text-[12px] font-semibold text-[#147449]">Leitor desbloqueado com sucesso.</div>}
      <article className={pageCardClass}>
        <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[14px] font-bold text-[#19294c]">Leitor</h2><button type="button" disabled={confirmLoading||unlocked} onClick={()=>{setConfirming(false);setConfirmMessage('')}} className="h-[34px] rounded-[8px] border border-[#c6cedb] bg-white px-3 text-[10px] font-semibold text-[#315bbd] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30 disabled:opacity-50">Trocar leitor</button></div>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Detail label="Nome" value={selectedReader.name}/><Detail label="Tipo" value={selectedReader.type==='STUDENT'?'aluno':'professor'}/><Detail label="Matrícula" value={selectedReader.registrationNumber}/><div><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#fdebec] px-3 py-1 text-[10px] font-semibold text-[#b42331]">bloqueado</span></dd></div></dl>
      </article>
      <article className={pageCardClass}>
        <h2 className="mb-4 text-[14px] font-bold text-[#19294c]">Resumo do desbloqueio</h2>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_248px]"><dl className="grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2"><Detail label="Leitor" value={`${selectedReader.name} · ${selectedReader.type==='STUDENT'?'aluno':'professor'}`}/><Detail label="Bloqueio atual desde" value={formatDate(selectedReader.blockedAt)}/><Detail label="Matrícula" value={selectedReader.registrationNumber}/><Detail label="Data do desbloqueio" value={formatDate(new Date())}/></dl><aside className="rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] p-4"><p className="text-[9px] font-bold uppercase tracking-[0.04em] text-[#315bbd]">O que acontece ao confirmar</p><p className="mt-2 text-[11px] font-semibold leading-[17px] text-[#293d70]">O leitor volta a poder fazer novos empréstimos e renovações. Os empréstimos em andamento e a multa do atraso não mudam.</p></aside></div>
        <div className="mt-4 flex flex-col gap-3 border-t border-[#dfe3ea] pt-3 sm:flex-row sm:items-center"><p className="flex-1 text-[10px] leading-4 text-[#718096]">O desbloqueio vale imediatamente e fica registrado com o seu nome, data e hora.</p><div className="flex justify-end gap-2"><button type="button" disabled={confirmLoading||unlocked} onClick={()=>{setConfirming(false);setConfirmMessage('')}} className="h-[38px] rounded-[8px] border border-[#c6cedb] bg-white px-4 text-[11px] font-semibold text-[#315bbd] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30 disabled:opacity-50">Cancelar</button><button type="button" disabled={confirmLoading||unlocked} onClick={confirmUnlock} className="inline-flex h-[38px] min-w-[172px] items-center justify-center gap-2 rounded-[8px] bg-[#315bbd] px-4 text-[11px] font-semibold text-white transition hover:bg-[#294fa9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30 disabled:cursor-wait disabled:opacity-65">{confirmLoading&&<LoaderCircle aria-hidden="true" className="size-3.5 animate-spin"/>}{unlocked?'Confirmado':confirmLoading?'Desbloqueando...':confirmMessage?'Tentar novamente':'Confirmar desbloqueio'}</button></div></div>
      </article>
    </section> : <section aria-live="polite" className="space-y-3">
      <article className={pageCardClass}>
        <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[14px] font-bold text-[#19294c]">Leitor</h2><button type="button" onClick={()=>setSelectedReaderId(null)} className="h-[34px] rounded-[8px] border border-[#c6cedb] bg-white px-3 text-[10px] font-semibold text-[#315bbd] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Trocar leitor</button></div>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Detail label="Nome" value={selectedReader.name}/><Detail label="Tipo" value={selectedReader.type==='STUDENT'?'aluno':'professor'}/><Detail label="Matrícula" value={selectedReader.registrationNumber}/><div><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#fdebec] px-3 py-1 text-[10px] font-semibold text-[#b42331]">bloqueado</span></dd></div></dl>
      </article>
      <article className={pageCardClass}>
        <h2 className="mb-4 text-[14px] font-bold text-[#19294c]">Bloqueio atual</h2>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Detail label="Data do bloqueio" value={formatDate(selectedReader.blockedAt)}/><Detail label="Motivo do bloqueio" value="Não retornado pela API"/><div><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Atrasos atuais</dt><dd className="mt-1"><span className="rounded-full bg-[#eef1f6] px-3 py-1 text-[10px] font-semibold text-[#52627f]">Não retornados pela API</span></dd></div></dl>
        {/* TODO(backend): obter motivo do bloqueio e resumo dos atrasos atuais. */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#e6e9ef] pt-3"><button type="button" onClick={()=>setSelectedReaderId(null)} className="h-[38px] rounded-[8px] border border-[#c6cedb] bg-white px-4 text-[11px] font-semibold text-[#19294c] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Voltar</button><button type="button" onClick={()=>{setConfirming(true);setConfirmMessage('')}} className="h-[38px] rounded-[8px] bg-[#315bbd] px-5 text-[11px] font-semibold text-white transition hover:bg-[#294fa9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Desbloquear</button></div>
      </article>
    </section> : <section aria-live="polite" className={`mt-4 ${pageCardClass} ${!readers?.length?'border border-dashed border-[#c6cedb]':''}`}>
      {readers?.length ? <><h2 id="blocked-readers-heading" className="mb-2 px-2 text-[12px] font-bold text-[#19294c]">Leitores bloqueados encontrados</h2><div className="overflow-x-auto"><table aria-labelledby="blocked-readers-heading" className="w-full min-w-[640px] border-collapse text-left text-[11px] text-[#19294c]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-medium uppercase text-[#8792a5]"><th scope="col" className="px-3 py-2">Nome</th><th scope="col" className="px-3 py-2">Tipo</th><th scope="col" className="px-3 py-2">Matrícula</th><th scope="col" className="px-3 py-2">Data de bloqueio</th><th scope="col" aria-label="Selecionar leitor"/></tr></thead><tbody>{readers.map(reader=>{const isSelected=selectedReaderId===`${reader.type}-${reader.id}`;return <tr key={`${reader.type}-${reader.id}`} className={`border-b border-[#c6cedb] last:border-0 ${isSelected?'bg-[#eef3ff]':'hover:bg-[#fafbfe]'}`}><td className="px-3 py-3 font-semibold">{reader.name}</td><td className="px-3 py-3">{reader.type==='STUDENT'?'aluno':'professor'}</td><td className="px-3 py-3">{reader.registrationNumber}</td><td className="px-3 py-3">{formatDate(reader.blockedAt)}</td><td className="px-3 py-3 text-right"><button type="button" aria-label={isSelected?`Leitor ${reader.name} selecionado`:`Selecionar leitor ${reader.name}`} aria-pressed={isSelected} onClick={()=>setSelectedReaderId(isSelected?null:`${reader.type}-${reader.id}`)} className="inline-flex items-center gap-1 rounded px-1 py-1 text-[10px] font-semibold text-[#315bbd] transition hover:bg-[#eef3ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">{isSelected?'selecionado':'selecionar'}<ChevronRight aria-hidden="true" className="size-3.5"/></button></td></tr>})}</tbody></table></div></>
      : readers ? <div className="flex min-h-[170px] flex-col items-center justify-center px-4 py-8 text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><Search aria-hidden="true" className="size-5"/></span><h2 className="text-[13px] font-bold text-[#19294c]">Nenhum leitor encontrado</h2><p className="mt-1 max-w-[360px] text-[10px] leading-4 text-[#718096]">Nenhum leitor bloqueado corresponde aos critérios informados. Confira o nome, a matrícula ou o CPF e tente novamente.</p></div>
      : <div className="flex min-h-[170px] flex-col items-center justify-center px-4 py-8 text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><BookOpen aria-hidden="true" className="size-5"/></span><h2 className="text-[13px] font-bold text-[#19294c]">Comece definindo os critérios</h2><p className="mt-1 max-w-[360px] text-[11px] leading-[17px] text-[#718096]">Informe nome, matrícula ou CPF para identificar o leitor bloqueado.</p></div>}
    </section>}
  </div></DashboardLayout>
}

function Detail({ label, value }: { label: string; value?: string | null }) {
  return <div className="min-w-0"><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">{label}</dt><dd className="mt-1 break-words text-[12px] font-medium leading-[17px] text-[#19294c]">{value || '—'}</dd></div>
}

function formatDate(value: Date | string | null | undefined) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR').format(date)
}

function formatCpf(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  return digits
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3}\.\d{3})(\d{1,2})$/, '$1-$2')
}

function formatDateTime(value: Date | string | null | undefined) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(date)
}
