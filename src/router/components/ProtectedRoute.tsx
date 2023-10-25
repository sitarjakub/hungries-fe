import { FC, ReactNode, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { PageLayout } from '@/router/components/PageLayout.tsx'

export const ProtectedRoute = ({ element }: { element: FC }): ReactNode => {
    const navigate = useNavigate()

    useEffect(() => {
        const accessToken = CookieService.getAccessToken()
        if (!accessToken || accessToken.expiration < Date.now()) {
            CookieService.removeAllCookies()
            navigate('/')
        }
    }, [navigate])

    return PageLayout(element)
}
