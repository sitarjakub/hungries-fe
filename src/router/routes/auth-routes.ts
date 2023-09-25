import { MyProfile } from '@/pages/MyProfile'
import { CreatePost } from '@/pages/CreatePost'
import { IRoute } from '@/router/router.interface'

export const authRoutes: IRoute[] = [
    { path: 'create-post', element: CreatePost },
    { path: 'profile', element: MyProfile },
]
