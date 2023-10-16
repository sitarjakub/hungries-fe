import { IToken } from '@/services/cookies/cookies.interface'
import Cookies from 'js-cookie'
import { CookiesType } from '@/services/cookies/cookies.enum'

const domain = "localhost"

export const CookieService = {
    setAccessToken: (token: IToken) => {        
        Cookies.set(CookiesType.access, token.token, {
            expires: new Date(token.expiration),
            path: '/',
            domain
        })
        Cookies.set(CookiesType.accessExp, token.expiration.toString(), {
            expires: new Date(token.expiration + 1000 * 60),
            path: '/',
            domain
        })
    },
    getAccessToken: (): IToken | undefined => {
        const token = Cookies.get(CookiesType.access)
        const exp = Cookies.get(CookiesType.accessExp)

        if (token && exp) {
            return { token, expiration: parseInt(exp) }
        }
        return undefined
    },
    setRefreshToken: (token: IToken) => {
        Cookies.set(CookiesType.refresh, token.token, {
            expires: new Date(token.expiration),
            path: '/',
            domain
        })
        Cookies.set(CookiesType.refreshExp, token.expiration.toString(), {
            expires: new Date(token.expiration + 1000 * 60),
            path: '/',
            domain
        })
    },
    getRefreshToken: (): IToken | undefined => {
        const token = Cookies.get(CookiesType.refresh)
        const exp = Cookies.get(CookiesType.refreshExp)

        if (token && exp) {
            return { token, expiration: parseInt(exp) }
        }
        return undefined
    },
    removeAllCookies: () => {
        Cookies.remove(CookiesType.access)
        Cookies.remove(CookiesType.accessExp)
        Cookies.remove(CookiesType.refresh)
        Cookies.remove(CookiesType.refreshExp)
    },
}
