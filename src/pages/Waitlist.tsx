import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, BookOpen, LoaderCircle, RotateCw } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageFieldClass, pagePrimaryButtonClass, pageSecondaryButtonClass, pageTitleClass } from '@/lib/pageStyles'

type BookDetails = Awaited<ReturnType<typeof window.authAPI.getBookSearchDetails>>
type WaitlistEntry = Awaited<ReturnType<typeof window.authAPI.listBookWaitlist>>[number]
type ReaderPreview = Awaited<ReturnType<typeof window.authAPI.previewWaitlistEntry>>
type ReaderSearchResult = Awaited<ReturnType<typeof window.authAPI.searchUsers>>[number]

function formatDateTime(value: Date | string | null | undefined) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(date)
}

function getReader(entry: WaitlistEntry) {
  if (entry.student) return { ...entry.student, type: 'aluno' }
  if (entry.professor) return { ...entry.professor, type: 'professor' }
  return null
}

export default function Waitlist() {
  const { bookId } = useParams<{ bookId: string }>()
  const navigate = useNavigate()
  const [book, setBook] = useState<BookDetails | null>(null)
  const [entries, setEntries] = useState<WaitlistEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [registrationNumber, setRegistrationNumber] = useState('')
  const [searchingReader, setSearchingReader] = useState(false)
  const [preview, setPreview] = useState<ReaderPreview | null>(null)
  const [identifiedReader, setIdentifiedReader] = useState<ReaderSearchResult | null>(null)
  const [lookupError, setLookupError] = useState('')
  const [addStage, setAddStage] = useState<'lookup' | 'confirm'>('lookup')
  const [addSubmitting, setAddSubmitting] = useState(false)
  const [addError, setAddError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [entryToRemove, setEntryToRemove] = useState<WaitlistEntry | null>(null)
  const [removeSubmitting, setRemoveSubmitting] = useState(false)
  const [removeError, setRemoveError] = useState('')
  const [removeSuccess, setRemoveSuccess] = useState('')

  const load = useCallback(async () => {
    if (!bookId) {
      setError('Livro não encontrado.')
      setLoading(false)
      return
    }
    setLoading(true)
    setError('')
    try {
      const [bookResult, entryResult] = await Promise.all([
        window.authAPI.getBookSearchDetails(bookId),
        window.authAPI.listBookWaitlist(bookId),
      ])
      setBook(bookResult)
      setEntries(entryResult)
    } catch (cause) {
      setBook(null)
      setEntries([])
      const message = cause instanceof Error ? cause.message : String(cause)
      setError(message.includes('WAITLIST_BOOK_NOT_FOUND') || message.includes('BOOK_NOT_FOUND')
        ? 'Este livro não foi encontrado.'
        : 'Não foi possível carregar a lista de espera. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }, [bookId])

  useEffect(() => { void load() }, [load])
  const orderedEntries = useMemo(() => [...entries].sort((left, right) => left.position - right.position), [entries])
  const available = (book?.availableCopies ?? 0) > 0

  function openAdd() {
    setSuccessMessage('')
    setRemoveSuccess('')
    setAddOpen(true)
    setRegistrationNumber('')
    setPreview(null)
    setIdentifiedReader(null)
    setLookupError('')
    setAddStage('lookup')
    setAddError('')
  }

  function closeAdd() {
    setAddOpen(false)
    setRegistrationNumber('')
    setPreview(null)
    setIdentifiedReader(null)
    setLookupError('')
    setAddStage('lookup')
    setAddError('')
  }

  async function confirmAdd() {
    if (!bookId || !preview || addSubmitting) return
    setAddSubmitting(true)
    setAddError('')
    try {
      const result = await window.authAPI.addWaitlistEntry({ bookId, registrationNumber: preview.reader.registrationNumber })
      setSuccessMessage(`${result.reader.name} entrou na fila na posição ${result.position}.`)
      closeAdd()
      await load()
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause)
      setAddError(message.includes('WAITLIST_DUPLICATE')
        ? 'Este leitor já está na lista. Nenhum dado foi alterado; consulte a posição atual na fila.'
        : message.includes('WAITLIST_BOOK_AVAILABLE')
          ? 'Há exemplar disponível. A lista de espera não pode ser usada agora.'
          : message.includes('WAITLIST_CONCURRENT_UPDATE_RETRY')
            ? 'A fila mudou durante a inclusão. Confira a posição e tente novamente.'
            : 'Não foi possível incluir o leitor. Nenhum dado foi gravado. Tente novamente em instantes.')
    } finally {
      setAddSubmitting(false)
    }
  }

  async function confirmRemove() {
    if (!entryToRemove || removeSubmitting) return
    setRemoveSubmitting(true)
    setRemoveError('')
    try {
      await window.authAPI.removeWaitlistEntry({ entryId: entryToRemove.id, confirmed: true })
      setRemoveSuccess(`${getReader(entryToRemove)?.person.name ?? 'Leitor'} foi removido da fila.`)
      setEntryToRemove(null)
      await load()
    } catch {
      setRemoveError('Não foi possível remover o leitor. A fila não foi alterada. Tente novamente.')
    } finally {
      setRemoveSubmitting(false)
    }
  }

  function openRemove(entry: WaitlistEntry) {
    setSuccessMessage('')
    setRemoveSuccess('')
    setEntryToRemove(entry)
    setRemoveError('')
  }

  async function lookupReader(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const normalized = registrationNumber.trim()
    setLookupError('')
    setPreview(null)
    setIdentifiedReader(null)
    if (!normalized) {
      setLookupError('Informe a matrícula do leitor.')
      return
    }
    if (normalized.length > 40) {
      setLookupError('A matrícula deve ter até 40 caracteres.')
      return
    }
    if (!bookId) return
    setSearchingReader(true)
    try {
      setPreview(await window.authAPI.previewWaitlistEntry({ bookId, registrationNumber: normalized }))
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : String(cause)
      if (message.includes('WAITLIST_DUPLICATE')) {
        const duplicate = entries.find((entry) => getReader(entry)?.registrationNumber === normalized)
        setIdentifiedReader(duplicate ? { id: getReader(duplicate)?.id ?? '', name: getReader(duplicate)?.person.name ?? '', type: duplicate.student ? 'STUDENT' : 'PROFESSOR', registrationNumber: normalized, status: 'ACTIVE', blockedAt: null, blockReason: null } : null)
        setLookupError(duplicate ? `Este leitor já está na lista deste livro e ocupa a posição ${duplicate.position}. Consulte a fila abaixo.` : 'Este leitor já está na lista deste livro. Consulte a fila abaixo.')
      } else if (message.includes('WAITLIST_READER_BLOCKED') || message.includes('WAITLIST_EMAIL_INVALID')) {
        let reader: ReaderSearchResult | null = null
        try {
          reader = (await window.authAPI.searchUsers({ registrationNumber: normalized }))[0] ?? null
        } catch {
          reader = null
        }
        setIdentifiedReader(reader)
        setLookupError(message.includes('WAITLIST_READER_BLOCKED')
          ? 'Leitor bloqueado não pode entrar na lista. Regularize a pendência e desbloqueie o leitor antes de tentar novamente.'
          : 'Leitor sem e-mail válido não pode entrar na lista. Atualize o cadastro do leitor e tente novamente.')
      } else if (message.includes('WAITLIST_READER_NOT_FOUND')) setLookupError('Nenhum leitor foi encontrado com essa matrícula.')
      else if (message.includes('WAITLIST_BOOK_AVAILABLE')) setLookupError('Há exemplar disponível. A lista de espera não pode ser usada agora.')
      else setLookupError('Não foi possível buscar o leitor. Tente novamente.')
    } finally {
      setSearchingReader(false)
    }
  }

  return <DashboardLayout><div className={pageContentClass}>
    <nav aria-label="Caminho da página" className="mb-4 flex flex-wrap items-center gap-2 text-[11px] text-[#718096]"><button type="button" onClick={() => navigate('/books/search')} className="hover:text-[#315bbd]">Livros</button><span aria-hidden="true">›</span><button type="button" onClick={() => bookId && navigate(`/books/search/${bookId}`)} className="hover:text-[#315bbd]">Buscar livro</button><span aria-hidden="true">›</span><span>{book?.title ?? 'Lista de espera'}</span></nav>
    <header className="mb-4 flex flex-wrap items-start justify-between gap-4"><div><div className="flex flex-wrap gap-2"><button type="button" onClick={() => bookId && navigate(`/books/search/${bookId}`)} className={pageSecondaryButtonClass}><ArrowLeft aria-hidden="true" className="mr-2 size-3.5" />Voltar</button><button type="button" onClick={() => bookId && navigate(`/books/search/${bookId}/waitlist/history`)} className={pageSecondaryButtonClass}>Histórico</button><button type="button" disabled={!book || available || !book.isActive} onClick={openAdd} className={pagePrimaryButtonClass}>Adicionar leitor</button></div><h1 className={`mt-3 ${pageTitleClass}`}>Lista de espera</h1><p className="mt-1 text-[11px] text-[#718096]">{book ? `${book.title} · ${book.authors.map((author) => author.name).join(', ') || 'Autor não informado'}` : 'Carregando dados do livro...'}</p></div>{book && <div className="grid min-w-[320px] grid-cols-3 gap-2"><article className={`${pageCardClass} px-3 py-3`}><p className="text-[9px] font-bold uppercase text-[#718096]">Situação do livro</p><span className={`mt-2 inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${book.isActive ? 'bg-[#e5f5ee] text-[#16804d]' : 'bg-[#fdebec] text-[#b42331]'}`}>{book.isActive ? 'ativo' : 'inativo'}</span></article><article className={`${pageCardClass} px-3 py-3`}><p className="text-[9px] font-bold uppercase text-[#718096]">Exemplares</p><p className="mt-1 text-[18px] font-bold text-[#19294c]">{book.totalCopies}</p><p className="text-[9px] text-[#718096]">{book.availableCopies} disponíveis</p></article><article className={`${pageCardClass} px-3 py-3`}><p className="text-[9px] font-bold uppercase text-[#718096]">Na fila</p><p className="mt-1 text-[18px] font-bold text-[#19294c]">{entries.length}</p></article></div>}</header>

    {successMessage && <div role="status" className="mb-3 rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-4 py-3 text-[11px] font-semibold text-[#147449]">Leitor incluído na lista. {successMessage}</div>}
    {removeSuccess && <div role="status" className="mb-3 rounded-[10px] border border-[#b7e5ce] bg-[#f0fbf5] px-4 py-3 text-[11px] font-semibold text-[#147449]">{removeSuccess}</div>}
    {available && <div role="status" className="mb-3 rounded-[10px] border border-[#f2d7a5] bg-[#fff8e8] px-4 py-3 text-[11px] font-medium text-[#8a5200]">Há exemplar disponível. A lista de espera só vale para livros sem exemplar disponível.</div>}
    {loading ? <section role="status" aria-live="polite" className={`${pageCardClass} flex min-h-[260px] items-center justify-center gap-2 text-[12px] text-[#718096]`}><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Carregando lista de espera...</section>
      : error ? <section role="alert" className={`${pageCardClass} flex min-h-[260px] flex-col items-center justify-center px-5 py-8 text-center`}><AlertCircle aria-hidden="true" className="mb-3 size-5 text-[#b42331]" /><h2 className="text-[14px] font-bold text-[#19294c]">Não foi possível exibir a fila</h2><p className="mt-1 text-[11px] text-[#718096]">{error}</p><button type="button" onClick={() => void load()} className={`${pagePrimaryButtonClass} mt-4`}><RotateCw aria-hidden="true" className="mr-2 size-3.5" />Tentar novamente</button></section>
        : <section aria-labelledby="waitlist-heading" className={pageCardClass}><div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 id="waitlist-heading" className="text-[14px] font-bold text-[#19294c]">Fila de espera</h2>{orderedEntries.length > 0 && <span className="text-[10px] text-[#718096]">Em ordem de inclusão · o primeiro é o leitor da vez</span>}</div>{orderedEntries.length ? <div className="overflow-x-auto"><table aria-labelledby="waitlist-heading" className="w-full min-w-[820px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2.5">Posição</th><th scope="col" className="px-3 py-2.5">Leitor</th><th scope="col" className="px-3 py-2.5">Tipo</th><th scope="col" className="px-3 py-2.5">Matrícula</th><th scope="col" className="px-3 py-2.5">Incluído em</th><th scope="col" className="px-3 py-2.5">Situação</th><th scope="col" className="px-3 py-2.5"><span className="sr-only">Ações</span></th></tr></thead><tbody>{orderedEntries.map((entry) => { const reader = getReader(entry); return <tr key={entry.id} className={`border-b border-[#e6e9ef] last:border-0 ${entry.position === 1 ? 'bg-[#eef3ff]' : ''}`}><td className="px-3 py-3"><span className={`inline-flex size-7 items-center justify-center rounded-full text-[11px] font-bold ${entry.position === 1 ? 'bg-[#315bbd] text-white' : 'bg-[#e6e9ef] text-[#718096]'}`}>{entry.position}</span></td><td className="px-3 py-3 font-semibold text-[#19294c]">{reader?.person.name ?? 'Leitor indisponível'}</td><td className="px-3 py-3">{reader?.type ?? '—'}</td><td className="px-3 py-3">{reader?.registrationNumber ?? '—'}</td><td className="px-3 py-3">{formatDateTime(entry.createdAt)}</td><td className="px-3 py-3"><span className={`inline-flex rounded-full px-3 py-1 text-[10px] font-semibold ${entry.status === 'RESERVED' ? 'bg-[#eee5ff] text-[#7041b8]' : 'bg-[#e6e9ef] text-[#52627f]'}`}>{entry.status === 'RESERVED' ? 'reservado' : 'aguardando'}</span>{entry.status === 'RESERVED' && <p className="mt-1 max-w-[260px] text-[9px] leading-4 text-[#718096]">{entry.reservedCopyId ? `Exemplar reservado · prazo ${formatDateTime(entry.pickupDeadline)}` : 'Exemplar reservado'}</p>}{entry.notificationStatus === 'UNDELIVERED' && <p role="alert" className="mt-1 max-w-[260px] text-[9px] font-semibold leading-4 text-[#b42331]">E-mail não entregue ({entry.notificationAttempts} {entry.notificationAttempts === 1 ? 'tentativa' : 'tentativas'}). Prazo até {formatDateTime(entry.pickupDeadline)}.</p>}</td><td className="px-3 py-3 text-right"><button type="button" onClick={() => openRemove(entry)} className="text-[10px] font-semibold text-[#b42331] hover:underline">Remover</button></td></tr> })}</tbody></table></div> : <div className="flex min-h-[220px] flex-col items-center justify-center px-4 py-8 text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><BookOpen aria-hidden="true" className="size-5" /></span><h3 className="text-[13px] font-bold text-[#19294c]">Nenhum leitor na lista de espera</h3><p className="mt-1 max-w-[480px] text-[11px] leading-4 text-[#718096]">Quando alguém for adicionado, aparecerá aqui na ordem de chegada e o primeiro será avisado quando um exemplar for devolvido.</p></div>}</section>}
        {entryToRemove && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#19294c]/45 p-4"><section role="dialog" aria-modal="true" aria-labelledby="remove-reader-title" className={`${pageCardClass} w-full max-w-[500px]`}><div className="mb-3 flex items-start justify-between gap-3"><div><h2 id="remove-reader-title" className="text-[16px] font-bold text-[#19294c]">Remover leitor da lista</h2><p className="text-[11px] text-[#718096]">{getReader(entryToRemove)?.person.name ?? 'Leitor'} · posição {entryToRemove.position}</p></div><button type="button" disabled={removeSubmitting} onClick={() => setEntryToRemove(null)} aria-label="Fechar" className="rounded p-1 text-[#315bbd] disabled:opacity-50">×</button></div>{removeError && <div role="alert" className="mb-3 rounded-[10px] border border-[#f1c4c8] bg-[#fff5f5] px-3 py-2 text-[11px] text-[#a52836]">{removeError}</div>}<aside className="rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] p-3"><p className="text-[9px] font-bold uppercase text-[#315bbd]">O que acontece ao confirmar</p><p className="mt-1 text-[11px] leading-4 text-[#293d70]">Os leitores seguintes avançam uma posição. A remoção fica registrada no histórico com o seu nome.</p></aside><div className="mt-4 flex justify-end gap-2 border-t border-[#e6e9ef] pt-3"><button type="button" disabled={removeSubmitting} onClick={() => setEntryToRemove(null)} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" disabled={removeSubmitting} onClick={() => void confirmRemove()} className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-[8px] bg-[#b42331] px-4 text-[11px] font-semibold text-white disabled:opacity-60">{removeSubmitting && <LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />}{removeSubmitting ? 'Removendo...' : removeError ? 'Tentar novamente' : 'Remover leitor'}</button></div></section></div>}
    {addOpen && book && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#19294c]/45 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget && !searchingReader && !addSubmitting) closeAdd() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="add-reader-title" className={`${pageCardClass} max-h-[90vh] w-full max-w-[520px] overflow-y-auto`}>
        <div className="mb-4 flex items-start justify-between gap-3"><div><h2 id="add-reader-title" className="text-[15px] font-bold text-[#19294c]">{addStage === 'lookup' ? 'Adicionar leitor à lista' : 'Confirmar inclusão'}</h2><p className="text-[10px] text-[#718096]">{addStage === 'confirm' ? `${preview?.reader.name ?? ''} · ${preview?.reader.type === 'STUDENT' ? 'aluno' : 'professor'} · matrícula ${preview?.reader.registrationNumber ?? ''}` : book.title}</p></div><button type="button" disabled={searchingReader || addSubmitting} onClick={closeAdd} aria-label="Fechar" className="rounded p-1 text-[#315bbd] hover:bg-[#eef3ff] disabled:opacity-50">×</button></div>
        {addStage === 'lookup' ? <>
          {lookupError && <div role="alert" className={`mb-3 rounded-[10px] border px-3 py-2.5 text-[10px] leading-4 ${lookupError.includes('já está na lista') ? 'border-[#f2d7a5] bg-[#fff8e8] text-[#8a5200]' : 'border-[#f1c4c8] bg-[#fff5f5] text-[#a52836]'}`}><p className="font-bold">{lookupError.includes('já está na lista') ? 'Leitor já incluído' : lookupError.includes('bloqueado') ? 'Leitor bloqueado não pode entrar na lista' : lookupError.includes('e-mail') ? 'Leitor sem e-mail válido não pode entrar na lista' : 'Não foi possível buscar o leitor'}</p><p className="mt-0.5">{lookupError}</p></div>}
          <form onSubmit={lookupReader} noValidate><label className="flex flex-col gap-1 text-[10px] font-medium text-[#52627f]">Matrícula do leitor *<input autoFocus value={registrationNumber} onChange={(event) => { setRegistrationNumber(event.target.value); setLookupError(''); setPreview(null); setIdentifiedReader(null) }} autoComplete="off" maxLength={40} placeholder="Ex.: 2025104512" aria-invalid={Boolean(lookupError && lookupError.includes('matrícula'))} className={`${pageFieldClass} h-[38px] text-[11px]`} /></label><p className="mt-2 text-[10px] text-[#718096]">Pressione Enter para buscar o leitor.</p><div className="mt-3 flex justify-end gap-2"><button type="button" onClick={closeAdd} className={pageSecondaryButtonClass}>Cancelar</button><button type="submit" disabled={searchingReader} className={pagePrimaryButtonClass}>{searchingReader && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{searchingReader ? 'Buscando leitor...' : preview || identifiedReader ? 'Trocar matrícula' : 'Buscar leitor'}</button></div></form>
          {preview && <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#e6e9ef] pt-3"><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Nome</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{preview.reader.name}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Tipo</dt><dd className="mt-1 text-[11px] text-[#19294c]">{preview.reader.type === 'STUDENT' ? 'aluno' : 'professor'}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Matrícula</dt><dd className="mt-1 text-[11px] text-[#19294c]">{preview.reader.registrationNumber}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#e5f5ee] px-3 py-1 text-[10px] font-semibold text-[#16804d]">ativo</span></dd></div><div className="col-span-2"><dt className="text-[9px] font-semibold uppercase text-[#718096]">E-mail</dt><dd className="mt-1"><span className="rounded-full bg-[#e5f5ee] px-3 py-1 text-[10px] font-semibold text-[#16804d]">válido</span></dd></div><div className="col-span-2 rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] p-3"><dt className="text-[9px] font-bold uppercase text-[#315bbd]">Posição na fila</dt><dd className="mt-1 text-[24px] font-bold leading-7 text-[#19294c]">{preview.position}</dd><p className="mt-1 text-[9px] text-[#718096]">Entrará no final da fila e será avisado por e-mail quando um exemplar for devolvido.</p></div></dl>}
          {identifiedReader && <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-[#e6e9ef] pt-3"><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Nome</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{identifiedReader.name}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Tipo</dt><dd className="mt-1 text-[11px] text-[#19294c]">{identifiedReader.type === 'STUDENT' ? 'aluno' : 'professor'}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Matrícula</dt><dd className="mt-1 text-[11px] text-[#19294c]">{identifiedReader.registrationNumber}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Situação</dt><dd className="mt-1 text-[11px] text-[#19294c]">{lookupError.includes('bloqueado') ? 'bloqueado' : 'ativo'}</dd></div><div className="col-span-2"><dt className="text-[9px] font-semibold uppercase text-[#718096]">E-mail</dt><dd className="mt-1 text-[11px] italic text-[#718096]">Não informado</dd></div></dl>}
          {preview && <div className="mt-4 flex justify-end gap-2 border-t border-[#e6e9ef] pt-3"><button type="button" onClick={closeAdd} className={pageSecondaryButtonClass}>Cancelar</button><button type="button" onClick={() => setAddStage('confirm')} className={pagePrimaryButtonClass}>Continuar</button></div>}
        </> : preview && <>
          {addError && <div role="alert" className="mb-3 rounded-[10px] border border-[#f1c4c8] bg-[#fff5f5] px-3 py-2.5 text-[10px] leading-4 text-[#a52836]"><p className="font-bold">Não foi possível incluir o leitor</p><p className="mt-0.5">{addError}</p></div>}
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3"><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Nome</dt><dd className="mt-1 text-[11px] font-semibold text-[#19294c]">{preview.reader.name}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Tipo</dt><dd className="mt-1 text-[11px] text-[#19294c]">{preview.reader.type === 'STUDENT' ? 'aluno' : 'professor'}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Matrícula</dt><dd className="mt-1 text-[11px] text-[#19294c]">{preview.reader.registrationNumber}</dd></div><div><dt className="text-[9px] font-semibold uppercase text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#e5f5ee] px-3 py-1 text-[10px] font-semibold text-[#16804d]">ativo</span></dd></div><div className="col-span-2"><dt className="text-[9px] font-semibold uppercase text-[#718096]">E-mail</dt><dd className="mt-1"><span className="rounded-full bg-[#e5f5ee] px-3 py-1 text-[10px] font-semibold text-[#16804d]">válido</span></dd></div></dl><aside className="mt-3 rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] p-3"><p className="text-[9px] font-bold uppercase text-[#315bbd]">Posição na fila</p><p className="mt-1 text-[24px] font-bold leading-7 text-[#19294c]">{preview.position}</p><p className="mt-1 text-[9px] text-[#718096]">Entrará no final da fila e será avisado por e-mail quando um exemplar for devolvido.</p></aside><div className="mt-4 flex justify-end gap-2 border-t border-[#e6e9ef] pt-3"><button type="button" disabled={addSubmitting} onClick={() => { setAddError(''); setAddStage('lookup') }} className={pageSecondaryButtonClass}>Voltar</button><button type="button" disabled={addSubmitting} onClick={() => void confirmAdd()} className={pagePrimaryButtonClass}>{addSubmitting && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{addSubmitting ? 'Incluindo...' : addError ? 'Tentar novamente' : 'Confirmar inclusão'}</button></div>
        </>}
      </section>
    </div>}
  </div></DashboardLayout>
}

export function WaitlistHistory() {
  const { bookId } = useParams<{ bookId: string }>()
  const navigate = useNavigate()
  return <DashboardLayout><div className={pageContentClass}><button type="button" onClick={() => bookId && navigate(`/books/search/${bookId}/waitlist`)} className={pageSecondaryButtonClass}><ArrowLeft aria-hidden="true" className="mr-2 size-3.5" />Voltar</button><header className="mb-4 mt-4"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Lista de espera</p><h1 className={pageTitleClass}>Histórico da lista</h1></header><section role="alert" className={pageCardClass}><h2 className="text-[14px] font-bold text-[#19294c]">Histórico indisponível</h2><p className="mt-2 text-[11px] leading-4 text-[#718096]">O sistema registra as movimentações, mas ainda não oferece uma consulta IPC para exibi-las.</p>{/* TODO(backend): adicionar IPC para consultar eventos da lista de espera por livro. */}</section></div></DashboardLayout>
}
