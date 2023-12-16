import { NavbarLink } from '@/components/navbar/navbar-link.tsx'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils.ts'
import { Dispatch, SetStateAction } from 'react'
import { useAppSelector } from '@/redux/store.ts'

export const Sidebar = ({
  open,
  setOpen,
}: {
  open: boolean
  setOpen: Dispatch<SetStateAction<boolean>>
}) => {
  const currentUser = useAppSelector((state) => state.user)
  const { t } = useTranslation()

  const handleCloseSidebar = () => {
    setOpen(false)
  }

  return (
    <div
      className={cn(
        'fixed top-14 bottom-0 w-full z-50 transition-all duration-300 ease-in-out flex md:hidden',
        open ? 'left-0' : 'left-[-100%]'
      )}
    >
      <div
        className={
          'min-w-[50%] max-w-[80%] h-full bg-white flex flex-col items-start gap-3 pl-4'
        }
      >
        <NavbarLink
          path="/"
          title={t('components.navbar.home')}
          closeSidebar={handleCloseSidebar}
        />
        <NavbarLink
          path="/explore"
          title={t('components.navbar.explore')}
          closeSidebar={handleCloseSidebar}
        />
        {currentUser._id === undefined && (
          <>
            <NavbarLink
              path="/login"
              title={t('components.navbar.login')}
              closeSidebar={handleCloseSidebar}
            />
            <NavbarLink
              path="/register"
              title={t('components.navbar.register')}
              closeSidebar={handleCloseSidebar}
            />
          </>
        )}
      </div>
      <span
        className={'h-full flex-grow transition-all backdrop-blur duration-500'}
      ></span>
    </div>
  )
}
