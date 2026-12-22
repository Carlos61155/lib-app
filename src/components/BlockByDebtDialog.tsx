import { useRef, useState, type FormEvent } from 'react'
import { AlertCircle, LoaderCircle, X } from 'lucide-react'
import { pageCardClass, pageLabelClass, pagePrimaryButtonClass, pageSecondaryButtonClass } from '@/lib/pageStyles'

type Reader = {
  id: string
  name: string
  type: 'STUDENT' | 'PROFESSOR'
  registrationNumber: string
}

type Props = {
  reader: Reader
  onClose: () => void
  onSuccess: () => void
}

export function BlockByDebtDialog({ reader, onClose, onSuccess }: Props) {
  const reasonRef = useRef<HTMLTextAreaElement>(null)
  const [reason, setReason] = useState('')
  const [step, setStep] = useState<'reason' | 'confirm'>('reason')
  const [fieldError, setFieldError] = useState('')
  const [requestError, setRequestError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const trimmedReason = reason.trim()

  function continueToConfirmation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!trimmedReason || !/[\p{L}\p{N}]/u.test(trimmedReason)) {
      setFieldError('Informe um motivo com letras ou números.')
      reasonRef.current?.focus()
      return
    }
    setFieldError('')
    setRequestError('')
    setStep('confirm')
  }

  async function confirmBlock() {
    setSubmitting(true)
    setRequestError('')
    try {
      await window.authAPI.blockReader({
        readerId: reader.id,
        readerType: reader.type,
        reason: `Inadimplência: ${trimmedReason}`,
      })
      onSuccess()
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      // TODO(backend): the current API rejects a new delinquency block when an overdue block is active.
      setRequestError(message.includes('READER_ALREADY_BLOCKED')
        ? 'Já existe um bloqueio ativo para este leitor. Nenhuma informação foi alterada.'
        : 'Não foi possível bloquear o leitor. A situação continua inalterada; tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  function closeIfIdle() {
    if (!submitting) onClose()
  }

  return <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#19294c]/45 p-4" onKeyDown={event => { if (event.key === 'Escape') closeIfIdle() }}>
    {step === 'reason' ? <section role="dialog" aria-modal="true" aria-labelledby="block-debt-title" className={`${pageCardClass} my-auto w-full max-w-[520px]`}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div><h2 id="block-debt-title" className="text-[16px] font-bold text-[#19294c]">Bloquear por inadimplência</h2><p className="text-[11px] text-[#718096]">{reader.name} · {reader.type === 'STUDENT' ? 'aluno' : 'professor'} · matrícula {reader.registrationNumber}</p></div>
        <button type="button" disabled={submitting} onClick={closeIfIdle} aria-label="Fechar" className="rounded p-1 text-[#315bbd] disabled:opacity-50"><X aria-hidden="true" className="size-4" /></button>
      </div>
      <form noValidate onSubmit={continueToConfirmation}>
        {fieldError && <p role="alert" className="mb-3 flex items-center gap-2 rounded-[8px] border border-[#f1c4c8] bg-[#fff5f5] px-3 py-2 text-[11px] font-medium text-[#a52836]"><AlertCircle aria-hidden="true" className="size-4 shrink-0" />Corrija o motivo destacado.</p>}
        <label className={pageLabelClass} htmlFor="block-debt-reason">Motivo</label>
        <textarea ref={reasonRef} id="block-debt-reason" className="mt-2 min-h-20 w-full min-w-0 resize-y rounded-[8px] border border-[#c6cedb] bg-white px-[10px] py-2 text-[13px] font-medium text-[#19294c] placeholder:font-normal placeholder:text-[#8792a5] outline-none transition focus:border-[#315bbd] focus:ring-2 focus:ring-[#315bbd]/20 aria-[invalid=true]:border-[#c43d4b] aria-[invalid=true]:focus:ring-[#c43d4b]/20" value={reason} onChange={event => { setReason(event.currentTarget.value); setFieldError('') }} maxLength={1985} placeholder="Descreva a inadimplência" aria-invalid={Boolean(fieldError)} aria-describedby={fieldError ? 'block-debt-reason-error' : undefined} />
        {fieldError && <p id="block-debt-reason-error" role="alert" className="mt-1 text-[10px] font-medium text-[#c43d4b]">{fieldError}</p>}
        <p className="mt-2 text-[10px] text-[#718096]">O bloqueio permanece até ser removido por um bibliotecário.</p>
        <div className="mt-4 flex flex-col-reverse justify-end gap-2 border-t border-[#e6e9ef] pt-3 sm:flex-row">
          <button type="button" disabled={submitting} onClick={closeIfIdle} className={pageSecondaryButtonClass}>Cancelar</button>
          <button type="submit" disabled={submitting} className={pagePrimaryButtonClass}>Continuar</button>
        </div>
      </form>
    </section> : <section role="dialog" aria-modal="true" aria-labelledby="confirm-block-debt-title" className={`${pageCardClass} my-auto w-full max-w-[560px]`}>
      <div className="mb-3 flex items-start justify-between gap-3">
        <div><h2 id="confirm-block-debt-title" className="text-[16px] font-bold text-[#19294c]">Confirmar bloqueio</h2><p className="text-[11px] text-[#718096]">{reader.name} · {reader.type === 'STUDENT' ? 'aluno' : 'professor'} · matrícula {reader.registrationNumber}</p></div>
        <button type="button" disabled={submitting} onClick={closeIfIdle} aria-label="Fechar" className="rounded p-1 text-[#315bbd] disabled:opacity-50"><X aria-hidden="true" className="size-4" /></button>
      </div>
      {requestError && <div role="alert" className="mb-3 rounded-[10px] border border-[#f1c4c8] bg-[#fff5f5] px-3 py-2 text-[11px] text-[#a52836]"><p className="font-semibold">Não foi possível bloquear o leitor</p><p className="mt-1">{requestError}</p></div>}
      <dl className="grid gap-3 sm:grid-cols-2"><div><dt className="text-[9px] font-bold uppercase text-[#718096]">Tipo de bloqueio</dt><dd className="mt-1 text-[11px] text-[#19294c]">Por inadimplência</dd></div><div className="sm:col-span-2"><dt className="text-[9px] font-bold uppercase text-[#718096]">Motivo</dt><dd className="mt-1 break-words text-[11px] text-[#19294c]">{trimmedReason}</dd></div></dl>
      <aside className="mt-3 rounded-[10px] border border-[#c7d5ff] bg-[#edf2ff] p-3"><p className="text-[9px] font-bold uppercase text-[#315bbd]">O que acontece ao confirmar</p><p className="mt-1 text-[11px] leading-4 text-[#293d70]">O leitor não poderá fazer novos empréstimos nem renovações. Os empréstimos em andamento e as datas de devolução não serão alterados.</p></aside>
      <p className="mt-3 text-[10px] text-[#718096]">O registro do bloqueio será mantido no histórico.</p>
      <div className="mt-4 flex flex-col-reverse justify-end gap-2 border-t border-[#e6e9ef] pt-3 sm:flex-row">
        <button type="button" disabled={submitting} onClick={() => { setRequestError(''); setStep('reason') }} className={pageSecondaryButtonClass}>Voltar</button>
        <button type="button" disabled={submitting} onClick={() => void confirmBlock()} className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-[8px] bg-[#b42331] px-4 text-[11px] font-semibold text-white disabled:cursor-wait disabled:opacity-60">{submitting && <LoaderCircle aria-hidden="true" className="size-3.5 animate-spin" />}{submitting ? 'Bloqueando...' : requestError ? 'Tentar novamente' : 'Confirmar bloqueio'}</button>
      </div>
    </section>}
  </div>
}
