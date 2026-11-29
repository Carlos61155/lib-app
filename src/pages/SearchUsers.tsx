import { useMemo, useState, type FormEvent } from 'react'
import { AlertCircle, BookUser, ChevronLeft, ChevronRight, Info, LoaderCircle, Search, X } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageDescriptionClass, pageFieldClass, pageLabelClass, pagePrimaryButtonClass, pageSecondaryButtonClass, pageTitleClass } from '@/lib/pageStyles'

type Filters = { name: string; registrationNumber: string; cpf: string; type: '' | 'STUDENT' | 'PROFESSOR'; status: '' | 'ACTIVE' | 'BLOCKED' }
type Reader = Awaited<ReturnType<typeof window.authAPI.searchUsers>>[number]
const emptyFilters: Filters = { name: '', registrationNumber: '', cpf: '', type: '', status: '' }
const pageSize = 4

function formatDate(value: Date | string | null) {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat('pt-BR').format(date)
}

export default function SearchUsers() {
  const [filters, setFilters] = useState(emptyFilters)
  const [readers, setReaders] = useState<Reader[] | null>(null)
  const [selectedReader, setSelectedReader] = useState<Reader | null>(null)
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; registrationNumber?: string; cpf?: string }>({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [page, setPage] = useState(1)

  const pageCount = Math.ceil((readers?.length ?? 0) / pageSize)
  const visibleReaders = useMemo(() => readers?.slice((page - 1) * pageSize, page * pageSize) ?? [], [readers, page])

  function update<K extends keyof Filters>(key: K, value: Filters[K]) {
    setFilters((current) => ({ ...current, [key]: value }))
    setFieldErrors((current) => ({ ...current, [key]: undefined }))
    setError('')
  }

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSelectedReader(null)
    setReaders(null)
    setPage(1)
    setHasSearched(true)

    const name = filters.name.trim()
    const registrationNumber = filters.registrationNumber.trim()
    const cpf = filters.cpf.replace(/\D/g, '')
    const nextErrors = {
      ...(name && name.length < 2 ? { name: 'Informe ao menos 2 caracteres.' } : {}),
      ...(registrationNumber && registrationNumber.length > 40 ? { registrationNumber: 'A matrícula deve ter até 40 caracteres.' } : {}),
      ...(cpf && cpf.length !== 11 ? { cpf: 'Informe o CPF completo com 11 dígitos.' } : {}),
    }
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    if (!name && !registrationNumber && !cpf) return

    setLoading(true)
    try {
      const result = await window.authAPI.searchUsers({
        ...(name ? { name } : {}),
        ...(registrationNumber ? { registrationNumber } : {}),
        ...(cpf ? { cpf } : {}),
        ...(filters.type ? { type: filters.type } : {}),
        ...(filters.status ? { status: filters.status } : {}),
      })
      setReaders(result)
    } catch (reason) {
      const message = reason instanceof Error ? reason.message : String(reason)
      if (message.includes('USER_SEARCH_NAME_TOO_SHORT')) setFieldErrors((current) => ({ ...current, name: 'Informe ao menos 2 caracteres.' }))
      else if (message.includes('USER_SEARCH_CPF_INVALID')) setFieldErrors((current) => ({ ...current, cpf: 'Informe o CPF completo com 11 dígitos.' }))
      else setError('Não foi possível buscar os usuários. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  function clear() {
    setFilters(emptyFilters)
    setFieldErrors({})
    setReaders(null)
    setSelectedReader(null)
    setError('')
    setHasSearched(false)
    setPage(1)
  }

  const fields = [
    { key: 'name' as const, label: 'Nome', placeholder: 'Ex: Mariana Oliveira', error: fieldErrors.name, inputMode: undefined },
    { key: 'registrationNumber' as const, label: 'Matrícula', placeholder: 'Ex: 202188019342', error: fieldErrors.registrationNumber, inputMode: 'numeric' as const },
    { key: 'cpf' as const, label: 'CPF', placeholder: 'Ex: 000.000.000-00', error: fieldErrors.cpf, inputMode: 'numeric' as const },
  ]

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Usuários</p>
      <h1 className={`mt-1 ${pageTitleClass}`}>Buscar Usuários</h1>
      <p className={`mt-1 ${pageDescriptionClass}`}>Localize um aluno ou professor e conheça sua situação.</p>
    </header>

    <form onSubmit={search} noValidate className={pageCardClass}>
      <div className="mb-4 flex items-start gap-3">
        <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#eef3ff] text-[#315bbd]"><Search aria-hidden="true" className="size-4" /></span>
        <div><h2 className="text-[14px] font-bold leading-5 text-[#19294c]">Critérios de busca</h2><p className="text-[11px] leading-4 text-[#718096]">Preencha um ou mais campos para localizar os leitores</p></div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1.2fr_.75fr_.75fr]">
        {fields.map(({ key, label, placeholder, error: fieldError, inputMode }) => <label key={key} className={pageLabelClass}>
          <span>{label}</span>
          <input value={filters[key]} onChange={(event) => update(key, key === 'cpf' ? event.target.value.replace(/\D/g, '').slice(0, 11) : event.target.value)} inputMode={inputMode} autoComplete="off" placeholder={placeholder} className={pageFieldClass} aria-invalid={Boolean(fieldError)} />
          {fieldError && <span role="alert" className="text-[10px] font-normal text-[#b42331]">{fieldError}</span>}
        </label>)}
        <label className={pageLabelClass}><span>Tipo</span><select value={filters.type} onChange={(event) => update('type', event.target.value as Filters['type'])} className={pageFieldClass}><option value="">Todos</option><option value="STUDENT">Aluno</option><option value="PROFESSOR">Professor</option></select></label>
        <label className={pageLabelClass}><span>Situação</span><select value={filters.status} onChange={(event) => update('status', event.target.value as Filters['status'])} className={pageFieldClass}><option value="">Todas</option><option value="ACTIVE">Ativo</option><option value="BLOCKED">Bloqueado</option></select></label>
      </div>
      <div className="mt-4 flex flex-col gap-3 border-t border-[#e6e9ef] pt-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-1.5 text-[10px] text-[#8792a5]"><Info aria-hidden="true" className="size-3.5" />Você também pode apertar <kbd className="rounded border border-[#d6dce7] bg-[#f7f9fc] px-1.5 py-0.5 text-[9px]">Enter</kbd> para buscar</p>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={clear} className={pageSecondaryButtonClass}>Limpar filtros</button>
          <button type="submit" disabled={loading} className={pagePrimaryButtonClass}>{loading && <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" />}{loading ? 'Buscando...' : 'Buscar usuários'}</button>
        </div>
      </div>
    </form>

    {error && <div role="alert" className="mt-3 flex items-center gap-2 rounded-[10px] border border-[#f1c4c8] bg-[#fff5f5] px-4 py-3 text-[11px] text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />{error}</div>}

    {loading ? <section role="status" className={`${pageCardClass} mt-4 flex min-h-[260px] items-center justify-center gap-2 text-[12px] text-[#718096]`}><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />Buscando usuários...</section>
      : readers?.length ? <section aria-labelledby="search-users-results" className={`${pageCardClass} mt-4`}>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2"><div><h2 id="search-users-results" className="text-[13px] font-bold text-[#19294c]">Resultados da busca</h2><p className="text-[11px] text-[#718096]"><span className="font-bold text-[#315bbd]">{readers.length}</span> {readers.length === 1 ? 'usuário encontrado' : 'usuários encontrados'}</p></div><span className="text-[11px] text-[#718096]">Ordenados por nome</span></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[650px] border-collapse text-left text-[11px] text-[#52627f]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-semibold uppercase text-[#718096]"><th scope="col" className="px-3 py-2.5">Nome</th><th scope="col" className="px-3 py-2.5">Tipo</th><th scope="col" className="px-3 py-2.5">Matrícula</th><th scope="col" className="px-3 py-2.5">Situação</th><th scope="col" className="px-3 py-2.5">Data de bloqueio</th><th scope="col" className="px-3 py-2.5"><span className="sr-only">Ações</span></th></tr></thead>
          <tbody>{visibleReaders.map((reader) => <tr key={`${reader.type}-${reader.id}`} className="border-b border-[#e6e9ef] last:border-0 hover:bg-[#fafbfe]"><td className="px-3 py-3 font-semibold text-[#19294c]">{reader.name}</td><td className="px-3 py-3">{reader.type === 'STUDENT' ? 'aluno' : 'professor'}</td><td className="px-3 py-3">{reader.registrationNumber}</td><td className="px-3 py-3"><span className={`inline-flex min-w-[74px] justify-center rounded-full px-3 py-1 text-[10px] font-semibold ${reader.status === 'ACTIVE' ? 'bg-[#e5f5ee] text-[#16804d]' : 'bg-[#fdebec] text-[#b42331]'}`}>{reader.status === 'ACTIVE' ? 'ativo' : 'bloqueado'}</span></td><td className="px-3 py-3">{formatDate(reader.blockedAt)}</td><td className="px-3 py-3 text-right"><button type="button" onClick={() => setSelectedReader(reader)} className="inline-flex items-center gap-1 rounded px-1 py-1 text-[10px] font-semibold text-[#315bbd] hover:bg-[#eef3ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Ver detalhes<ChevronRight aria-hidden="true" className="size-3.5" /></button></td></tr>)}</tbody>
        </table></div>
        {pageCount > 1 && <nav aria-label="Paginação dos resultados" className="mt-3 flex justify-end gap-1"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} aria-label="Página anterior" className={`${pageSecondaryButtonClass} min-h-[32px] px-2 disabled:opacity-50`}><ChevronLeft aria-hidden="true" className="size-4" /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-current={page === number ? 'page' : undefined} onClick={() => setPage(number)} className={`${page === number ? 'bg-[#315bbd] text-white' : 'border border-[#c6cedb] bg-white text-[#19294c] hover:bg-[#f7f9fc]'} size-8 rounded-[6px] text-[11px] font-semibold`}>{number}</button>)}<button type="button" disabled={page === pageCount} onClick={() => setPage((current) => current + 1)} aria-label="Próxima página" className={`${pageSecondaryButtonClass} min-h-[32px] px-2 disabled:opacity-50`}><ChevronRight aria-hidden="true" className="size-4" /></button></nav>}
      </section> : <section aria-live="polite" className="mt-4 flex min-h-[260px] flex-col items-center justify-center rounded-[12px] border border-dashed border-[#c6cedb] bg-white px-5 py-8 text-center">
        <span className="mb-3 flex size-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#4e7de1]"><BookUser aria-hidden="true" className="size-5" /></span>
        <h2 className="text-[13px] font-bold text-[#19294c]">{hasSearched ? 'Informe ao menos um critério de busca' : 'Comece definindo os critérios'}</h2>
        <p className="mt-1 max-w-[420px] text-[10px] leading-4 text-[#718096]">{hasSearched ? 'Use nome, matrícula, CPF, tipo ou situação para localizar um leitor de sua escolha.' : 'Os usuários encontrados aparecerão aqui com sua situação atualizada.'}</p>
      </section>}

    {selectedReader && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#19294c]/35 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedReader(null) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="user-details-title" className={`${pageCardClass} w-full max-w-[560px]`}>
        <div className="mb-5 flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Usuários</p><h2 id="user-details-title" className={`mt-1 ${pageTitleClass}`}>Detalhes do usuário</h2></div><button type="button" onClick={() => setSelectedReader(null)} aria-label="Fechar detalhes" className="rounded p-1 text-[#718096] hover:bg-[#f1f3f7]"><X aria-hidden="true" className="size-5" /></button></div>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2"><div><dt className="text-[10px] font-semibold uppercase text-[#718096]">Nome</dt><dd className="mt-1 text-[12px] font-semibold text-[#19294c]">{selectedReader.name}</dd></div><div><dt className="text-[10px] font-semibold uppercase text-[#718096]">Tipo</dt><dd className="mt-1 text-[12px] text-[#19294c]">{selectedReader.type === 'STUDENT' ? 'aluno' : 'professor'}</dd></div><div><dt className="text-[10px] font-semibold uppercase text-[#718096]">Matrícula</dt><dd className="mt-1 text-[12px] text-[#19294c]">{selectedReader.registrationNumber}</dd></div><div><dt className="text-[10px] font-semibold uppercase text-[#718096]">Situação</dt><dd className="mt-1 text-[12px] text-[#19294c]">{selectedReader.status === 'ACTIVE' ? 'ativo' : 'bloqueado'}</dd></div><div><dt className="text-[10px] font-semibold uppercase text-[#718096]">Data de bloqueio</dt><dd className="mt-1 text-[12px] text-[#19294c]">{formatDate(selectedReader.blockedAt)}</dd></div></dl>
        <div className="mt-5 flex justify-end border-t border-[#e6e9ef] pt-4"><button type="button" onClick={() => setSelectedReader(null)} className={pageSecondaryButtonClass}>Fechar</button></div>
      </section>
    </div>}
  </div></DashboardLayout>
}
