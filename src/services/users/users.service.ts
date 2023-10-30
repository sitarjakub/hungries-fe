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

const APIURL = import.meta.env.VITE_API_URL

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
    refreshTokens: () => {
        const refreshToken = CookieService.getRefreshToken()

        if (refreshToken) {
            requests
                .post(`users/refresh-tokens`, {
                    refreshToken: refreshToken.token,
                })
                .then((res) => {
                    const tokens = res as IRefreshTokensResponse
                    CookieService.setAccessToken(tokens.accessToken)
                    CookieService.setRefreshToken(tokens.refreshToken)
                })
        } else throw Error('No refresh token found')
    },
    postProfilePic: (
        userId: string,
        picture: File
    ): Promise<{ message: string }> => {
        const formData = new FormData()
        formData.append('upload', picture)
        return requestsAuth.postFile(
            `users/${userId}/profile-picture`,
            formData
        )
    },
    getProfilePic: (userId: string): string => {
        return `${APIURL}/users/${userId}/profile-picture`
    },
}
