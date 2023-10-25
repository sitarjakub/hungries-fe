import { FC, ReactNode, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { AuthLayout } from '@/router/components/AuthLayout.tsx'

export const ProtectedRoute = ({ element }: { element: FC }): ReactNode => {
    const navigate = useNavigate()

    useEffect(() => {
        const accessToken = CookieService.getAccessToken()
        if (!accessToken) {
            CookieService.removeAllCookies()
            navigate('/')
        }
    }, [navigate])

    return AuthLayout(element)
}
