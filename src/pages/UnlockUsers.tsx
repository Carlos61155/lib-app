import { useState, type FormEvent } from 'react'
import { AlertCircle, Search, UsersRound, LoaderCircle, Info, ChevronRight } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import { pageCardClass, pageContentClass, pageDescriptionClass, pageFieldClass, pageLabelClass, pageTitleClass } from '@/lib/pageStyles'

type Filters = { name: string; registrationNumber: string; cpf: string }
type Reader = Awaited<ReturnType<typeof window.authAPI.searchBlockedReaders>>[number]
const empty: Filters = { name: '', registrationNumber: '', cpf: '' }

export default function UnlockUsers() {
  const [filters, setFilters] = useState(empty)
  const [readers, setReaders] = useState<Reader[] | null>(null)
  const [selectedReaderId, setSelectedReaderId] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; cpf?: string }>({})
  const [loading, setLoading] = useState(false)
  const selectedReader = readers?.find(reader => `${reader.type}-${reader.id}` === selectedReaderId)

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = filters.name.trim()
    const registrationNumber = filters.registrationNumber.trim()
    const cpf = filters.cpf.replace(/\D/g, '')
    setSelectedReaderId(null)
    if (!name && !registrationNumber && !cpf) {
      setFieldErrors({})
      setError('Informe ao menos um critério de busca.')
      setReaders(null)
      return
    }
    const nextFieldErrors = {
      ...(name && name.length < 2 ? { name: 'Informe ao menos 2 caracteres' } : {}),
      ...(cpf && cpf.length !== 11 ? { cpf: 'CPF incompleto, informe o valor completo' } : {}),
    }
    if (Object.keys(nextFieldErrors).length) {
      setFieldErrors(nextFieldErrors)
      setError('')
      setReaders(null)
      return
    }
    setFieldErrors({})
    setLoading(true)
    setError('')
    try {
      setReaders(await window.authAPI.searchBlockedReaders({
        ...(name ? { name } : {}),
        ...(registrationNumber ? { registrationNumber } : {}),
        ...(cpf ? { cpf } : {}),
      }))
    } catch {
      setReaders(null)
      setError('Não foi possível buscar leitores bloqueados. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  function clear() { setFilters(empty); setReaders(null); setSelectedReaderId(null); setError(''); setFieldErrors({}) }

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-5"><p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Usuários</p><h1 className={`mt-1 ${pageTitleClass}`}>Desbloquear Usuário</h1><p className={`mt-1 ${pageDescriptionClass}`}>Devolva o direito de empréstimo a um leitor que regularizou seus atrasos.</p></header>
    <div className="mb-5 flex items-center gap-3 text-[11px] text-[#718096]"><span className={`font-bold uppercase tracking-[0.06em] ${selectedReader?'text-[#718096]':'text-[#315bbd]'}`}>1&nbsp; Leitor</span><span className="h-px w-10 bg-[#c6cedb]"/><span className={`font-bold uppercase tracking-[0.06em] ${selectedReader?'text-[#315bbd]':''}`}>2&nbsp; Bloqueio</span><span className="h-px w-10 bg-[#c6cedb]"/><span>3&nbsp; Confirmação</span></div>
    <form onSubmit={search} noValidate className={pageCardClass}>
      <div className="mb-4 flex items-start gap-3"><span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#eef3ff] text-[#315bbd]"><Search aria-hidden="true" className="size-4"/></span><div><h2 className="text-[14px] font-bold leading-5 text-[#19294c]">Buscar leitor bloqueado</h2><p className="text-[11px] leading-4 text-[#718096]">Informe o nome (mínimo de 2 caracteres), a matrícula ou o CPF completo. Somente leitores bloqueados são listados.</p></div></div>
      {error && <p role="alert" className="mb-3 flex items-center gap-2 rounded-[8px] bg-[#fff0f1] px-3 py-2 text-[11px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0"/>{error}</p>}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {([['name','Nome','Ex: Maria Oliveira'],['registrationNumber','Matrícula','Ex: 2022981667'],['cpf','CPF','Ex:000.000.000-74']] as const).map(([key,label,placeholder]) => <label key={key} className={pageLabelClass}><span>{label}</span><input className={`${pageFieldClass} ${fieldErrors[key as 'name'|'cpf']?'border-[#c43d4b] focus:border-[#c43d4b] focus:ring-[#c43d4b]/20':''}`} value={filters[key]} onChange={e=>{setFilters(v=>({...v,[key]:e.target.value}));if(key==='name'||key==='cpf')setFieldErrors(v=>({...v,[key]:undefined}))}} placeholder={placeholder} inputMode={key==='cpf'?'numeric':undefined} autoComplete="off" aria-invalid={!!fieldErrors[key as 'name'|'cpf']}/>{fieldErrors[key as 'name'|'cpf']&&<span className="text-[10px] font-medium leading-4 text-[#c43d4b]" role="alert">{fieldErrors[key as 'name'|'cpf']}</span>}</label>)}
      </div>
      <div className="mt-4 flex flex-col gap-3 border-t border-[#e6e9ef] pt-3 sm:flex-row sm:items-center"><p className="flex flex-1 items-center gap-2 text-[10px] text-[#718096]"><Info aria-hidden="true" className="size-3.5 shrink-0"/>Dados atualizados em tempo real</p><div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" onClick={clear} className="h-[38px] rounded-[8px] border border-[#c6cedb] bg-white px-4 text-[11px] font-semibold text-[#19294c] hover:bg-[#f7f9fc]">Limpar</button><button type="submit" disabled={loading} className="inline-flex h-[38px] items-center justify-center gap-2 rounded-[8px] bg-[#315bbd] px-4 text-[11px] font-semibold text-white hover:bg-[#294fa9] disabled:cursor-wait disabled:opacity-65">{loading?<LoaderCircle aria-hidden="true" className="size-3.5 animate-spin"/>:<Search aria-hidden="true" className="size-3.5"/>}Buscar Leitor</button></div></div>
      <p className="mt-2 text-[10px] text-[#718096]">Você também pode apertar <kbd className="rounded border border-[#c6cedb] bg-[#f7f9fc] px-1.5 py-0.5 font-semibold">Enter</kbd> para buscar</p>
    </form>
    {selectedReader ? <section aria-live="polite" className="space-y-3">
      <article className={pageCardClass}>
        <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-[14px] font-bold text-[#19294c]">Leitor</h2><button type="button" onClick={()=>setSelectedReaderId(null)} className="h-[34px] rounded-[8px] border border-[#c6cedb] bg-white px-3 text-[10px] font-semibold text-[#315bbd] transition hover:bg-[#f7f9fc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">Trocar leitor</button></div>
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Detail label="Nome" value={selectedReader.name}/><Detail label="Tipo" value={selectedReader.type==='STUDENT'?'aluno':'professor'}/><Detail label="Matrícula" value={selectedReader.registrationNumber}/><div><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Situação</dt><dd className="mt-1"><span className="rounded-full bg-[#fdebec] px-3 py-1 text-[10px] font-semibold text-[#b42331]">bloqueado</span></dd></div></dl>
      </article>
      <article className={pageCardClass}>
        <h2 className="mb-4 text-[14px] font-bold text-[#19294c]">Bloqueio atual</h2>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3"><Detail label="Data do bloqueio" value={formatDate(selectedReader.blockedAt)}/><Detail label="Motivo do bloqueio" value="Aguardando integração"/><div><dt className="text-[10px] font-semibold uppercase tracking-[0.04em] text-[#718096]">Atrasos atuais</dt><dd className="mt-1"><span className="rounded-full bg-[#eef1f6] px-3 py-1 text-[10px] font-semibold text-[#52627f]">Não informado</span></dd></div></dl>
        {/* TODO(backend): obter motivo do bloqueio, empréstimos em atraso e total de atrasos antes de habilitar a confirmação. */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#e6e9ef] pt-3"><button type="button" onClick={()=>setSelectedReaderId(null)} className="h-[38px] rounded-[8px] border border-[#c6cedb] bg-white px-4 text-[11px] font-semibold text-[#19294c] transition hover:bg-[#f7f9fc]">Voltar</button><button type="button" disabled title="Aguardando dados do bloqueio" className="h-[38px] rounded-[8px] bg-[#315bbd] px-5 text-[11px] font-semibold text-white opacity-60">Desbloquear</button></div>
      </article>
    </section> : <section aria-live="polite" className={`mt-4 ${pageCardClass}`}>
      {readers?.length ? <><h2 className="mb-2 px-2 text-[12px] font-bold text-[#19294c]">Leitores bloqueados encontrados</h2><div className="overflow-x-auto"><table className="w-full min-w-[640px] border-collapse text-left text-[11px] text-[#19294c]"><thead><tr className="bg-[#f1f3f7] text-[9px] font-medium uppercase text-[#8792a5]"><th className="px-3 py-2">Nome</th><th className="px-3 py-2">Tipo</th><th className="px-3 py-2">Matrícula</th><th className="px-3 py-2">Data de bloqueio</th><th aria-label="Selecionar leitor"/></tr></thead><tbody>{readers.map(reader=>{const isSelected=selectedReaderId===`${reader.type}-${reader.id}`;return <tr key={`${reader.type}-${reader.id}`} className={`border-b border-[#c6cedb] last:border-0 ${isSelected?'bg-[#eef3ff]':'hover:bg-[#fafbfe]'}`}><td className="px-3 py-3 font-semibold">{reader.name}</td><td className="px-3 py-3">{reader.type==='STUDENT'?'aluno':'professor'}</td><td className="px-3 py-3">{reader.registrationNumber}</td><td className="px-3 py-3">{reader.blockedAt ? new Intl.DateTimeFormat('pt-BR').format(new Date(reader.blockedAt)) : '—'}</td><td className="px-3 py-3 text-right"><button type="button" aria-pressed={isSelected} onClick={()=>setSelectedReaderId(isSelected?null:`${reader.type}-${reader.id}`)} className="inline-flex items-center gap-1 rounded px-1 py-1 text-[10px] font-semibold text-[#315bbd] transition hover:bg-[#eef3ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315bbd]/30">{isSelected?'selecionado':'selecionar'}<ChevronRight aria-hidden="true" className="size-3.5"/></button></td></tr>})}</tbody></table></div></>
      : readers ? <div className="flex min-h-[170px] flex-col items-center justify-center text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><UsersRound aria-hidden="true" className="size-5"/></span><h2 className="text-[13px] font-bold text-[#19294c]">Nenhum leitor bloqueado encontrado</h2><p className="mt-1 text-[11px] text-[#718096]">Revise os dados informados e tente novamente.</p></div>
      : <div className="flex min-h-[170px] flex-col items-center justify-center px-4 py-8 text-center"><span className="mb-3 flex size-10 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><UsersRound aria-hidden="true" className="size-5"/></span><h2 className="text-[13px] font-bold text-[#19294c]">Comece definindo os critérios</h2><p className="mt-1 max-w-[360px] text-[11px] leading-[17px] text-[#718096]">Informe nome, matrícula ou CPF para identificar o leitor bloqueado.</p></div>}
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
