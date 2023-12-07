import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useNavigate } from 'react-router-dom'
import { useToast } from '@/components/ui/use-toast'
import { NavbarLink } from '@/components/navbar/navbar-link.tsx'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import { removeCurrentUser } from '@/redux/user/user-slice.ts'
import { useTranslation } from 'react-i18next'
import { CookieService } from '@/services/cookies/cookies.service'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'

export const Navbar = () => {
  const currentUser = useAppSelector((state) => state.user)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const { toast } = useToast()
  const { t, i18n } = useTranslation()

  const handleLogout = () => {
    CookieService.removeAllCookies()
    dispatch(removeCurrentUser())
    toast({
      title: t('components.navbar.messages.logout'),
    })
    navigate('/login')
  }

  const switchLanguage = () => {
    if (i18n.resolvedLanguage === 'en') {
      i18n.changeLanguage('cs')
    } else {
      i18n.changeLanguage('en')
    }
  }

  return (
    <div className="fixed top-0 w-full z-50 px-8 py-2 bg-white justify-end sm:right-8 flex gap-0 sm:gap-10 sm:w-auto sm:justify-end">
      <NavbarLink path="/" title={t('components.navbar.home')} />
      <NavbarLink path="/explore" title={t('components.navbar.explore')} />
      {currentUser._id !== undefined ? (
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
      ) : (
        <>
          <NavbarLink path="/login" title={t('components.navbar.login')} />
          <NavbarLink
            path="/register"
            title={t('components.navbar.register')}
          />
        </>
      )}
    </div>
  )
}
