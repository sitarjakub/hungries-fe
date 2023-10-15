import { Navbar } from '@/components/navbar/Navbar'
import { CookieService } from '@/services/cookies/cookies.service'
import { UserService } from '@/services/users/users.service'
import { ComponentType, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const AuthHOC = (Component: ComponentType, authenticate?: boolean) => {
    const [loading, setLoading] = useState<boolean>(true)
    const navigate = useNavigate()

    useEffect(() => {
        const accessToken = CookieService.getAccessToken()
        const refreshToken = CookieService.getRefreshToken()
        const currentTime = new Date().getTime()

        const handleLogout = async (): Promise<void> => {
            await CookieService.removeAllCookies()
            navigate('/login', {
                state: { from: window.location.pathname },
            })
        }

        const handleTokenUpdate = async (): Promise<void> => {
            if (refreshToken) {
                try {
                    await UserService.refreshTokens(refreshToken.token)
                    setLoading(false)
                } catch {
                    await handleLogout()
                }
            } else handleLogout()
        }

        if (!authenticate) {
            return
        }

        if (accessToken && refreshToken) {
            if (
                currentTime >= accessToken.expiration &&
                currentTime >= refreshToken.expiration
            ) {
                handleLogout()
                return
            }

            if (currentTime > accessToken.expiration) {
                if (
                    refreshToken !== undefined &&
                    currentTime < refreshToken.expiration
                ) {
                    handleTokenUpdate()
                } else {
                    if (accessToken !== undefined) {
                        handleLogout()
                    } else {
                        navigate('/login')
                    }
                }
                return
            }
        } else handleLogout()
    }, [])

    return loading ? (
        <div className="w-100 flex min-h-screen">
            <div className="fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
            <div className="ml-auto w-3/5 min-h-screen">
                <Navbar />
                <Component />
            </div>
        </div>
    ) : (
        <p>Loading...</p>
    )
}
