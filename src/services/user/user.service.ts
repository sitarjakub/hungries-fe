import { request } from "../api.service"
import { Credentials, LoginResponse } from "./user.interface"

export const UserService = {
    login: (credentials: Credentials): Promise<LoginResponse> => {
        return request.post('users/login', credentials)
    }
}