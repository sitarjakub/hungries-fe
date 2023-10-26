import { ReactNode, useEffect } from 'react'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { UserService } from '@/services/users/users.service.ts'
import { setCurrentUser } from '@/redux/user/userSlice.ts'
import { useAppDispatch, useAppSelector } from '@/redux/store.ts'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const currentUser = useAppSelector((state) => state.user)
    const dispatch = useAppDispatch()

    useEffect(() => {
        const accessToken = CookieService.getAccessToken()
        const refreshToken = CookieService.getRefreshToken()
        const currentTime = Date.now()

        if (accessToken !== undefined && accessToken.expiration > currentTime) {
            if (currentUser.id === undefined) {
                UserService.whoAmI()
                    .then((user) => {
                        dispatch(setCurrentUser(user))
                    })
                    .catch(CookieService.removeAllCookies)
            }

            const interval = setInterval(
                UserService.refreshTokens,
                1000 * 60 * 8
            )
            return () => clearInterval(interval)
        } else if (
            refreshToken !== undefined &&
            refreshToken.expiration > currentTime
        ) {
            UserService.refreshTokens().catch(CookieService.removeAllCookies)
        } else CookieService.removeAllCookies()
    }, [currentUser.id, dispatch])

    return children
}
