import { IToken } from '@/services/cookies/cookies.interface'
import Cookies from 'js-cookie'

export const CookieService = {
    setAccessToken: (token: IToken) => {
        Cookies.set('access_token', token.token, {
            expires: token.expiration,
        })
        Cookies.set('access_token_exp', token.expiration.toString(), {
            expires: token.expiration + 1000 * 60,
        })
    },
    getAccessToken: (): IToken | undefined => {
        const token = Cookies.get('access_token')
        const exp = Cookies.get('access_token_exp')

        if (token && exp) {
            return { token, expiration: parseInt(exp) }
        }
        return undefined
    },
    setRefreshToken: (token: IToken) => {
        Cookies.set('refresh_token', token.token, {
            expires: token.expiration,
        })
        Cookies.set('refresh_token_exp', token.expiration.toString(), {
            expires: token.expiration + 1000 * 60,
        })
    },
    getRefreshToken: (): IToken | undefined => {
        const token = Cookies.get('refresh_token')
        const exp = Cookies.get('refresh_token_exp')

        if (token && exp) {
            return { token, expiration: parseInt(exp) }
        }
        return undefined
    },
    removeAllCookies: () => {
        Cookies.remove('access_token')
        Cookies.remove('access_token_exp')
        Cookies.remove('refresh_token')
        Cookies.remove('refresh_token_exp')
    },
}
