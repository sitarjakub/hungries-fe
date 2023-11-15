import { ReactNode, useEffect } from 'react'
import { CookieService } from '@/services/cookies/cookies.service.ts'
import { UserService } from '@/services/users/users.service.ts'
import { setCurrentUser } from '@/redux/user/user-slice.ts'
import { useAppDispatch, useAppSelector } from '@/redux/store.ts'

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const currentUser = useAppSelector((state) => state.user)
  const dispatch = useAppDispatch()

  useEffect(() => {
    const accessToken = CookieService.getAccessToken()
    const refreshToken = CookieService.getRefreshToken()
    const currentTime = new Date().getTime()

    const updateUser = () => {
      UserService.whoAmI()
        .then((user) => {
          dispatch(setCurrentUser(user))
        })
        .catch(CookieService.removeAllCookies)
    }

    if (accessToken !== undefined && accessToken.expiration > currentTime) {
      if (currentUser._id === undefined) updateUser()

      const interval = setInterval(UserService.refreshTokens, 1000 * 60 * 8)
      return () => clearInterval(interval)
    } else if (
      refreshToken !== undefined &&
      refreshToken.expiration > currentTime
    ) {
      UserService.refreshTokens()
        .then((res) => {
          CookieService.setAccessToken(res.accessToken)
          CookieService.setRefreshToken(res.refreshToken)
          updateUser()
        })
        .catch(CookieService.removeAllCookies)
    } else CookieService.removeAllCookies()
  }, [currentUser._id, dispatch])

  return children
}
