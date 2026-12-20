import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { DashboardLayout } from '@/components/DashboardLayout'
import { UserRegistrationForm } from '@/components/UserRegistrationForm'
import { RegistrationSuccess, type RegistrationSuccessData } from '@/components/RegistrationSuccess'
import { pageContentClass, pageDescriptionClass, pageTitleClass } from '@/lib/pageStyles'

export default function Home() {
  const [registration, setRegistration] = useState<RegistrationSuccessData | null>(null)
  const isLibrarianRegistration = useLocation().pathname === '/librarians/register'

  return (
    <DashboardLayout>
      <header className={`${pageContentClass} mb-4`}>
        <h1 className={pageTitleClass}>{registration ? 'Usuário cadastrado' : isLibrarianRegistration ? 'Cadastrar bibliotecário' : 'Cadastrar usuário'}</h1>
        {!registration && <p className={pageDescriptionClass}>
          {isLibrarianRegistration ? 'Preencha os dados do novo bibliotecário. Os campos com * são obrigatórios' : 'Preencha os dados do novo usuário. Os campos com * são obrigatórios'}
        </p>}
      </header>
      {registration ? (
        <RegistrationSuccess data={registration} onFinish={() => setRegistration(null)} />
      ) : (
        <UserRegistrationForm onSuccess={setRegistration} initialProfile={isLibrarianRegistration ? 'Bibliotecário' : 'Aluno'} fixedProfile={isLibrarianRegistration} />
      )}
    </DashboardLayout>
  )
}
