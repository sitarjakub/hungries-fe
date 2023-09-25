import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { Homepage } from '@/pages/Homepage'
import { IRoute } from '@/router/router.interface'

export const publicRoutes: IRoute[] = [
    { path: '/', element: Homepage },
    { path: 'login', element: Login },
    { path: 'register', element: Register },
]
