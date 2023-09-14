import { FC } from "react"
import { Login } from "../pages/auth/Login"
import { Register } from "../pages/auth/Register"
import { Homepage } from "../pages/Homepage"

interface PublicRoute {
    path: string
    element: FC
}

export const publicRoutes: PublicRoute[] = [
    { path: '', element: Homepage },
    { path: 'login', element: Login},
    { path: 'register', element: Register},
]