import {
    ILoginData,
    ILoginResponse,
    IRefreshTokensResponse,
    IRegisterData,
} from '@/services/users/users.interface'
import { requests } from '@/services//http.no-auth'

export const UserService = {
    register: (data: IRegisterData): Promise<ILoginResponse> => {
        return requests.post(`users/register`, data)
    },
    login: (data: ILoginData): Promise<ILoginResponse> => {
        return requests.post(`users/login`, data)
    },
    refreshTokens: (refreshToken: string): Promise<IRefreshTokensResponse> => {
        return requests.post(`users/refresh-tokens`, {
            refreshToken: refreshToken,
        })
    },
}
