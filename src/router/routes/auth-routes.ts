import { MyProfile } from '@/pages/my-profile.tsx'
import { CreatePost } from '@/pages/create-post.tsx'
import { IRoute } from '@/router/router.interface'

export const authRoutes: IRoute[] = [
  { path: 'create-post', element: CreatePost },
  { path: 'profile', element: MyProfile },
]
