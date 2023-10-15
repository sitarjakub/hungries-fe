import {
    ILoginData,
    ILoginResponse,
    IRefreshTokensResponse,
    IRegisterData,
    IUser,
} from '@/services/users/users.interface'
import { requests } from '@/services//http.no-auth'
import { CookieService } from '@/services/cookies/cookies.service'
import { requestsAuth } from '@/services/http.auth'

export const UserService = {
    whoAmI: (): Promise<IUser> => {
        return requestsAuth.get(`users/whoami`)
    },
    register: (data: IRegisterData): Promise<ILoginResponse> => {
        return requests.post(`users/register`, data)
    },
    login: (data: ILoginData): Promise<ILoginResponse> => {
        return requests.post(`users/login`, data)
    },
    refreshTokens: (): Promise<IRefreshTokensResponse> => {
        const refreshToken = CookieService.getRefreshToken()

        if (refreshToken) {
            return requests.post(`users/refresh-tokens`, {
                refreshToken: refreshToken.token,
            })
        } else throw Error('No refresh token found')
    },
}
