import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { removeCurrentUser } from '@/redux/user/user-slice.ts'
import { useAppDispatch } from '@/redux/store.ts'
import { toast } from '@/components/ui/use-toast.ts'

interface UserDropdownItem {
  label: string
  action: () => void
}

export const UserDropdownItems = (): UserDropdownItem[] => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { t, i18n } = useTranslation()

  const handleSwitchLanguage = () => {
    if (i18n.resolvedLanguage === 'en') {
      i18n.changeLanguage('cs').catch(() => {
        toast({
          title: t('pages.settings.languageChangeError'),
          variant: 'error',
        })
      })
    } else {
      i18n.changeLanguage('en').catch(() => {
        toast({
          title: t('pages.settings.languageChangeError'),
          variant: 'error',
        })
      })
    }
  }

  const handleLogout = () => {
    CookieService.removeAllCookies()
    dispatch(removeCurrentUser())
    toast({
      title: t('components.navbar.messages.logout'),
    })
    navigate('/login')
  }

  return [
    {
      label: t('components.navbar.dropdown.profile'),
      action: () => navigate('/profile'),
    },
    {
      label: t('components.navbar.dropdown.settings'),
      action: () => navigate('/settings'),
    },
    {
      label: t('components.navbar.dropdown.createPost'),
      action: () => navigate('/create-post'),
    },
    {
      label: t('components.navbar.dropdown.switchLanguage'),
      action: handleSwitchLanguage,
    },
    {
      label: t('components.navbar.dropdown.logout'),
      action: handleLogout,
    },
  ]
}
