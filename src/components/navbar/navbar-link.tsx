import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button/button'
import { cn } from '@/lib/utils'

interface NavbarLinkInterface {
  path: string
  title: string
  closeSidebar?: () => void
  className?: string
}

export const NavbarLink = ({
  path,
  title,
  closeSidebar,
  className,
}: NavbarLinkInterface) => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleClick = () => {
    navigate(path)
    if (closeSidebar !== undefined) closeSidebar()
  }

  return (
    <Button
      variant={'link'}
      size={'auto'}
      onClick={handleClick}
      className={cn(
        className,
        path === location.pathname && 'text-secondary underline'
      )}
    >
      {title}
    </Button>
  )
}
