import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu.tsx'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import { useTranslation } from 'react-i18next'
import { useAppDispatch, useAppSelector } from '@/redux/store.ts'
import { useNavigate } from 'react-router-dom'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { removeCurrentUser } from '@/redux/user/user-slice.ts'
import { useToast } from '@/components/ui/use-toast.ts'

export const UserDropdown = () => {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((state) => state.user)
  const { toast } = useToast()
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()

  const switchLanguage = () => {
    if (i18n.resolvedLanguage === 'en') {
      i18n.changeLanguage('cs')
    } else {
      i18n.changeLanguage('en')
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

  return currentUser._id === undefined ? null : (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <ProfilePicture userId={currentUser._id} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <DropdownMenuItem onClick={() => navigate('/profile')}>
          {t('components.navbar.dropdown.profile')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate('/create-post')}>
          {t('components.navbar.dropdown.createPost')}
        </DropdownMenuItem>

        <DropdownMenuItem onClick={switchLanguage}>
          {t('components.navbar.dropdown.switchLanguage')}
        </DropdownMenuItem>

        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout}>
          {t('components.navbar.dropdown.logout')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
