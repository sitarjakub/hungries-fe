import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button/button'
import { cn } from '@/lib/utils'

interface NavbarLinkInterface {
    path: string
    title: string
}

export const NavbarLink = ({ path, title }: NavbarLinkInterface) => {
    const navigate = useNavigate()
    const location = useLocation()

    return (
        <Button
            variant={'link'}
            onClick={() => navigate(path)}
            className={cn(
                path === location.pathname && 'text-primary underline'
            )}
        >
            {title}
        </Button>
    )
}
