import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button/button.tsx'
import { useNavigate } from 'react-router-dom'

export const NotFound = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()

  return (
    <div className="flex flex-col min-h-screen items-center justify-center px-8 sm:w-2/3 sm:px-0 mx-auto py-[100px]">
      <h1 className="font-bold text-4xl">404</h1>
      <p className={'mt-2 font-semibold'}>{t('pages.notFound.description')}</p>
      <Button
        variant={'submit'}
        onClick={() => navigate('/')}
        className={'mt-6'}
      >
        {t('pages.notFound.backButton')}
      </Button>
    </div>
  )
}
