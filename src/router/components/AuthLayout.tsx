import { FC, useEffect } from 'react'
import { Navbar } from '@/components/navbar/Navbar.tsx'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { UserService } from '@/services/users/users.service.ts'
import { useNavigate } from 'react-router-dom'

export const AuthLayout = (Children: FC) => {
    const navigate = useNavigate()

    useEffect(() => {
        const accessToken = CookieService.getAccessToken()
        const refreshToken = CookieService.getRefreshToken()
        const currentTime = Date.now()

        const handleLogout = () => {
            CookieService.removeAllCookies()
            navigate('/')
        }

        if (accessToken !== undefined && accessToken.expiration > currentTime) {
            const interval = setInterval(
                UserService.refreshTokens,
                1000 * 60 * 8
            )
            return () => clearInterval(interval)
        } else if (
            refreshToken !== undefined &&
            refreshToken.expiration > currentTime
        ) {
            UserService.refreshTokens().catch(handleLogout)
        } else handleLogout()
    }, [navigate])

    return (
        <div className="w-100 flex min-h-screen">
            <div className="fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
            <div className="ml-auto w-3/5 min-h-screen">
                <Navbar />
                <Children />
            </div>
        </div>
    )
}
