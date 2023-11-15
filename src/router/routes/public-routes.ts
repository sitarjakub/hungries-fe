import { Login } from '@/pages/auth/Login'
import { Register } from '@/pages/auth/Register'
import { Homepage } from '@/pages/Homepage'
import { IRoute } from '@/router/router.interface'
import { Profile } from '@/pages/Profile.tsx'

export const publicRoutes: IRoute[] = [
  { path: '/', element: Homepage },
  { path: 'login', element: Login },
  { path: 'register', element: Register },
  { path: 'profile/:userId', element: Profile },
]
