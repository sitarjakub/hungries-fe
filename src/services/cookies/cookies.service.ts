import { IToken } from '@/services/cookies/cookies.interface'
import { Cookies } from 'react-cookie'
import { CookiesType } from '@/services/cookies/cookies.enum'

const cookies = new Cookies()
const domain = 'localhost'

export const CookieService = {
    setAccessToken: (token: IToken) => {
        cookies.set(CookiesType.access, token.token, {
            expires: new Date(token.expiration),
            path: '/',
            domain,
        })
        cookies.set(CookiesType.accessExp, token.expiration.toString(), {
            expires: new Date(token.expiration + 1000 * 60),
            path: '/',
            domain,
        })
    },
    getAccessToken: (): IToken | undefined => {
        const token = cookies.get(CookiesType.access)
        const exp = cookies.get(CookiesType.accessExp)

        if (token && exp) {
            return { token, expiration: parseInt(exp) }
        }
        return undefined
    },
    setRefreshToken: (token: IToken) => {
        cookies.set(CookiesType.refresh, token.token, {
            expires: new Date(token.expiration),
            path: '/',
            domain,
        })
        cookies.set(CookiesType.refreshExp, token.expiration.toString(), {
            expires: new Date(token.expiration + 1000 * 60),
            path: '/',
            domain,
        })
    },
    getRefreshToken: (): IToken | undefined => {
        const token = cookies.get(CookiesType.refresh)
        const exp = cookies.get(CookiesType.refreshExp)

        if (token && exp) {
            return { token, expiration: parseInt(exp) }
        }
        return undefined
    },
    removeAllCookies: () => {
        // cookies.remove(CookiesType.access)
        // cookies.remove(CookiesType.accessExp)
        // cookies.remove(CookiesType.refresh)
        // cookies.remove(CookiesType.refreshExp)
    },
}
