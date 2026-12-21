import { useState, type FormEvent } from 'react'
import { BookOpen, Check, LoaderCircle, Search } from 'lucide-react'
import { DashboardLayout } from '@/components/DashboardLayout'
import {
  pageCardClass,
  pageContentClass,
  pageDescriptionClass,
  pageFieldClass,
  pageLabelClass,
  pagePrimaryButtonClass,
  pageTitleClass,
} from '@/lib/pageStyles'

type Loan = Awaited<ReturnType<typeof window.authAPI.searchOngoingLoans>>[number]
type CopyDetails = Awaited<ReturnType<typeof window.authAPI.getCopyDetails>>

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

export default function ReceiveCopy() {
  const [inventoryCode, setInventoryCode] = useState('')
  const [checking, setChecking] = useState(false)
  const [validationError, setValidationError] = useState('')
  const [lookupError, setLookupError] = useState('')
  const [selection, setSelection] = useState<{ loan: Loan; copy: CopyDetails } | null>(null)

  async function submitCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLookupError('')
    setSelection(null)
    if (!inventoryCode.trim()) {
      setValidationError('Informe o código de tombo do exemplar devolvido.')
      return
    }
    setValidationError('')
    setChecking(true)
    try {
      const code = inventoryCode.trim()
      const [loans, copies] = await Promise.all([
        window.authAPI.searchOngoingLoans({ inventoryCode: code }),
        window.authAPI.searchCopies({ inventoryCode: code }),
      ])
      const loan = loans.find((item) => item.copy.inventoryCode === code)
      const copy = copies.find((item) => item.inventoryCode === code)
      if (!copy) {
        setLookupError('Não foi possível localizar este exemplar. Confira o código de tombo e tente novamente.')
        return
      }
      if (!loan) {
        const status = copy.status === 'AVAILABLE' ? 'disponível' : copy.status === 'RESERVED' ? 'reservado' : copy.status.toLowerCase()
        setLookupError(`Este exemplar não tem empréstimo em andamento. Situação atual: ${status}. Só exemplares emprestados podem ser recebidos.`)
        return
      }
      const details = await window.authAPI.getCopyDetails(copy.id)
      setSelection({ loan, copy: details })
    } catch {
      setLookupError('Não foi possível verificar o exemplar. Tente novamente.')
    } finally {
      setChecking(false)
    }
  }

  return <DashboardLayout><div className={pageContentClass}>
    <header className="mb-4">
      <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#315bbd]">Empréstimos</p>
      <h1 className={pageTitleClass}>Receber exemplar</h1>
      <p className={pageDescriptionClass}>Registre a devolução de uma cópia emprestada.</p>
    </header>

    <Stepper step={1} />

    <section className={pageCardClass}>
      <h2 className="mb-2 text-[13px] font-bold text-[#19294c]">Exemplar devolvido</h2>
      <form onSubmit={submitCode}>
        <label className={pageLabelClass}>
          <span>Código de tombo <span aria-hidden="true">*</span></span>
          <span className="flex flex-col gap-2 sm:flex-row">
            <input value={inventoryCode} onChange={(event) => { setInventoryCode(event.target.value); setValidationError('') }} autoComplete="off" placeholder="Leia ou digite o código de tombo" disabled={checking} aria-invalid={Boolean(validationError)} aria-describedby={validationError ? 'inventory-code-error' : 'inventory-code-help'} className={`${pageFieldClass} min-w-0 flex-1`} />
            <button type="submit" disabled={checking} className={`${pagePrimaryButtonClass} shrink-0`}>
              {checking ? <LoaderCircle aria-hidden="true" className="mr-2 size-3.5 animate-spin" /> : <Search aria-hidden="true" className="mr-2 size-3.5" />}
              {checking ? 'Verificando...' : 'Verificar exemplar'}
            </button>
          </span>
        </label>
        {validationError ? <p id="inventory-code-error" role="alert" className="mt-1 text-[10px] text-[#b42331]">{validationError}</p> : <p id="inventory-code-help" className="mt-1 text-[10px] text-[#718096]">Digite o código ou leia o código de barras com o leitor.</p>}
      </form>
    </section>

    {lookupError && <section role="alert" className="mt-3 rounded-[10px] border border-[#ffd28a] bg-[#fff8eb] px-4 py-3 text-[11px] leading-[17px] text-[#895313]">{lookupError}</section>}

    {selection ? <section aria-live="polite" className={`mt-3 ${pageCardClass}`}>
      <h2 className="text-[13px] font-bold text-[#19294c]">Empréstimo localizado</h2>
      <p className="mt-1 text-[11px] text-[#52627f]">{selection.copy.book.title} · tombo {selection.copy.inventoryCode} · {selection.loan.student?.person.name ?? selection.loan.professor?.person.name}</p>
    </section> : <section aria-live="polite" className={`mt-3 ${pageCardClass}`}>
      <div className="flex min-h-[180px] flex-col items-center justify-center rounded-[8px] border border-dashed border-[#c6cedb] px-4 text-center">
        <span className="mb-2 flex size-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#315bbd]"><BookOpen aria-hidden="true" className="size-5" /></span>
        <h2 className="text-[12px] font-bold text-[#19294c]">Aguardando o código de tombo</h2>
        <p className="mt-1 max-w-[360px] text-[9px] leading-4 text-[#718096]">Leia o código de barras da etiqueta ou digite o código para localizar o empréstimo.</p>
      </div>
    </section>}
  </div></DashboardLayout>
}
