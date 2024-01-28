import { Login } from '@/pages/auth/login.tsx'
import { Register } from '@/pages/auth/register.tsx'
import { Homepage } from '@/pages/homepage.tsx'
import { IRoute } from '@/router/router.interface'
import { Profile } from '@/pages/profile.tsx'
import { Explore } from '@/pages/explore.tsx'

export const publicRoutes: IRoute[] = [
  { path: '/', element: Homepage },
  { path: '/explore', element: Explore },
  { path: 'login', element: Login },
  { path: 'register', element: Register },
  { path: 'profile/:userId', element: Profile },
]
