import { Navbar } from '@/components/navbar/Navbar'
import { CookieService } from '@/services/cookies/cookies.service'
import { ComponentType } from 'react'
import { Navigate } from 'react-router-dom'

export const AuthHOC = (Component: ComponentType, authenticate?: boolean) => {
    const checkAuth: () => boolean = () => {
        const token = CookieService.getAccessToken()

        if (
            token &&
            new Date().getTime() < new Date(token.expiration).getTime()
        ) {
            return true
        }
        return false
    }

    return authenticate !== true || (authenticate && checkAuth()) ? (
        <div className="w-100 flex min-h-screen">
            <div className="fixed top-0 left-0 overflow-hidden w-2/5 h-screen picnic-img bg-cover"></div>
            <div className="ml-auto w-3/5 min-h-screen">
                <Navbar />
                <Component />
            </div>
        </div>
    ) : (
        <Navigate to={'/login'} />
    )
}
