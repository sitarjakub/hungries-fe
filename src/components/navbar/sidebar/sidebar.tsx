import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils.ts'
import { Dispatch, SetStateAction, useRef, useState } from 'react'
import { useAppSelector } from '@/redux/store.ts'
import { ProfilePicture } from '@/components/ui/profile-picture.tsx'
import {
  ChevronDown,
  Flame,
  Home,
  Settings,
  UserCircle2,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button/button.tsx'
import { Link, useLocation } from 'react-router-dom'
import { UserDropdownItems } from '@/components/navbar/user-dropdown/user-dropdown-items.ts'

export const Sidebar = ({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
}) => {
  const currentUser = useAppSelector((state) => state.user)
  const { t } = useTranslation()
  const location = useLocation()
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)
  const userDropdownRef = useRef<HTMLDivElement>(null)

  const dropdownItems = UserDropdownItems()
  const links = [
    {
      to: '/',
      label: t('components.navbar.home'),
      icon: Home,
    },
    {
      to: '/explore',
      label: t('components.navbar.explore'),
      icon: Flame,
    },
    {
      to: '/settings',
      label: t('components.navbar.settings'),
      icon: Settings,
    },
    {
      to: '/profile',
      label: t('components.navbar.account'),
      icon: UserCircle2,
    },
  ]

  const handleCloseSidebar = () => {
    setOpen(false)
  }

  return (
    <div
      className={cn(
        'fixed bottom-0 w-full h-full z-50 transition-all duration-500 md:hidden flex flex-col gap-8 backdrop-blur-lg px-4 pt-20 pb-12',
        open ? 'top-0' : 'top-[-100%]'
      )}
    >
      <Button
        onClick={handleCloseSidebar}
        size={'icon'}
        className={'absolute top-5 left-5'}
      >
        <X />
      </Button>

      {currentUser._id !== undefined ? (
        <div
          className={cn(
            'w-full bg-background rounded-xl py-2 px-4 transition-all duration-500 overflow-hidden',
            userDropdownOpen
              ? `h-[${userDropdownRef?.current?.scrollHeight}px]`
              : 'h-16'
          )}
          ref={userDropdownRef}
        >
          <div className={'h-12 flex items-center justify-between'}>
            <div className={'flex items-center gap-4'}>
              <ProfilePicture
                userId={currentUser._id}
                className={'h-12 w-12'}
              />
              <div>
                <p className="text-sm font-bold">{currentUser.displayName}</p>
                <p className="text-xs text-gray-500">{currentUser.email}</p>
              </div>
            </div>

            <Button
              size={'icon'}
              onClick={() => setUserDropdownOpen((prev) => !prev)}
            >
              <ChevronDown
                className={cn(
                  'transition-transform duration-500',
                  userDropdownOpen ? 'rotate-180' : 'rotate-0'
                )}
              />
            </Button>
          </div>

          <div className={cn('flex flex-col items-start pt-4')}>
            {dropdownItems.map((item, index) => (
              <Button key={index} onClick={item.action} size={'md'}>
                {item.label}
              </Button>
            ))}
          </div>
        </div>
      ) : (
        <div
          className={
            'flex flex-col items-start gap-4 bg-background rounded-xl p-4'
          }
        >
          <Link to={'/login'}>{t('components.navbar.login')}</Link>
          <Link to={'/register'}>{t('components.navbar.register')}</Link>
        </div>
      )}

      <div
        className={'w-full flex flex-col gap-8 bg-background rounded-xl p-8'}
      >
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={'flex items-center gap-4'}
          >
            {
              <link.icon
                className={cn(
                  'h-7 w-7',
                  location.pathname === link.to && 'stroke-primary'
                )}
              />
            }
            <p
              className={cn(
                'text-lg font-bold',
                location.pathname === link.to && 'text-primary'
              )}
            >
              {link.label}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
