import {
  ILoginData,
  ILoginResponse,
  IRefreshTokensResponse,
  IRegisterData,
  IUser,
  IUserBrief,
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
  refreshTokens: (): Promise<IRefreshTokensResponse> => {
    const refreshToken = CookieService.getRefreshToken()
    return requests.post(`users/refresh-tokens`, {
      refreshToken: refreshToken?.token,
    })
  },
  postProfilePic: (picture: File): Promise<IUser> => {
    const formData = new FormData()
    formData.append('upload', picture)
    return requestsAuth.postFile(`users/profile-picture`, formData)
  },
  getProfilePic: (userId: string): string => {
    return `${APIURL}users/${userId}/profile-picture`
  },
  getUserBrief: (userId: string): Promise<IUserBrief> => {
    return requests.get(`users/${userId}`)
  },
  followUser: (userId: string): Promise<IUser> => {
    return requestsAuth.post(`users/${userId}/follow`)
  },
  deleteAccount: () => {
    return requestsAuth.delete(`users`)
  },
}
