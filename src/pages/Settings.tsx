import { Button } from '@/components/ui/button/button.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import { useTranslation } from 'react-i18next'
import { toast } from '@/components/ui/use-toast.ts'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog.tsx'
import { UserService } from '@/services/users/users.service.ts'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { removeCurrentUser } from '@/redux/user/user-slice.ts'
import { useTheme } from '@/hooks/use-theme.ts'
import { Label } from '@/components/ui/label.tsx'

export const Settings = () => {
  const { t, i18n } = useTranslation()
  const { theme, setTheme } = useTheme()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleLanguageChange = (value: string) => {
    i18n.changeLanguage(value).catch(() => {
      toast({
        title: t('pages.settings.languageChangeError'),
        variant: 'error',
      })
    })
  }

  const handleDeleteAccount = () => {
    UserService.deleteAccount()
      .then(() => {
        toast({
          title: t('pages.settings.messages.accountDeleted'),
        })
        CookieService.removeAllCookies()
        dispatch(removeCurrentUser())
        navigate('/')
      })
      .catch((err) => {
        toast({
          title: t('pages.settings.messages.accountDeleteFailed'),
          description: err.message,
          variant: 'error',
        })
      })
  }

  return (
    <div className="flex flex-col h-full justify-center px-8 sm:w-2/3 sm:px-0 mx-auto py-[100px]">
      <h1 className="text-center text-4xl mb-10">
        {t('pages.settings.title')}
      </h1>

      <div className={'flex flex-col gap-4 justify-center'}>
        <div className={'w-full'}>
          <Label>{t('pages.settings.language')}</Label>
          <Select value={i18n.language} onValueChange={handleLanguageChange}>
            <SelectTrigger className={'w-full'}>
              <SelectValue placeholder={t('pages.settings.language')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={'en'}>
                {t('pages.settings.english')}
              </SelectItem>
              <SelectItem value={'cs'}>{t('pages.settings.czech')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className={'w-full'}>
          <Label>{t('pages.settings.theme')}</Label>
          <Select value={theme} onValueChange={setTheme}>
            <SelectTrigger className={'w-full'}>
              <SelectValue placeholder={t('pages.settings.theme')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={'light'}>
                {t('pages.settings.light')}
              </SelectItem>
              <SelectItem value={'dark'}>{t('pages.settings.dark')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant={'submit'}
              className={'bg-error hover:bg-red-900'}
              size={'lg'}
            >
              {t('pages.settings.deleteAccount')}
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                {t('pages.settings.deleteAccountModal.title')}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t('pages.settings.deleteAccountModal.description')}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                className={'border-0 text-white bg-success hover:bg-green-900'}
              >
                {t('pages.settings.deleteAccountModal.cancel')}
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteAccount}
                className={'bg-error hover:bg-red-900'}
              >
                {t('pages.settings.deleteAccountModal.delete')}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
