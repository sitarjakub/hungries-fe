export interface User {
    _id: string
    email: string
    password: string
    posts: string[]
    createdAt: string
    updatedAt: string
    __v: number
}

export interface Credentials {
    email: string
    password: string
}

export interface LoginResponse {
    user: User
    accessToken: string
    refreshToken: string
}