import { Sidebar } from '@/components/navbar/sidebar/sidebar.tsx'
import { Button } from '@/components/ui/button/button.tsx'
import { Menu } from 'lucide-react'
import { useState } from 'react'
import { UserDropdown } from '@/components/navbar/user-dropdown/user-dropdown.tsx'
import { useAppSelector } from '@/redux/store.ts'
import { NavbarLink } from '@/components/navbar/navbar-link.tsx'
import { useTranslation } from 'react-i18next'

export const Navbar = () => {
  const currentUser = useAppSelector((state) => state.user)
  const [openSidebar, setOpenSidebar] = useState<boolean>(false)
  const { t } = useTranslation()

  return (
    <>
      <div className="fixed top-0 right-0 z-50 px-8 bg-background h-14 w-full lg:w-3/5">
        <div className="flex h-full w-full mx-auto items-center justify-between md:hidden">
          <Button size={'icon'} onClick={() => setOpenSidebar((prev) => !prev)}>
            <Menu />
          </Button>

          <UserDropdown />
        </div>

        <div className="hidden md:flex justify-end items-center gap-8 h-full w-full">
          <NavbarLink
            path="/"
            title={t('components.navbar.home')}
            className="hidden md:inline-block"
          />
          <NavbarLink
            path="/explore"
            title={t('components.navbar.explore')}
            className="hidden md:inline-block"
          />
          {currentUser._id === undefined ? (
            <>
              <NavbarLink path="/login" title={t('components.navbar.login')} />
              <NavbarLink
                path="/register"
                title={t('components.navbar.register')}
              />
            </>
          ) : (
            <UserDropdown />
          )}
        </div>
      </div>
      <Sidebar open={openSidebar} setOpen={setOpenSidebar} />
    </>
  )
}
