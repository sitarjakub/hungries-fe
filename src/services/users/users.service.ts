import {
    ILoginData,
    ILoginResponse,
    IRegisterData,
    IRegisterResponse,
} from '@/services/users/users.interface'
import { requests } from '@/services//http.no-auth'

export const UserService = {
    register: (data: IRegisterData): Promise<IRegisterResponse> => {
        return requests.post(`users/register`, { json: data })
    },
    login: (data: ILoginData): Promise<ILoginResponse> => {
        return requests.post(`users/login`, { json: data })
    },
}
