import { Profile } from "@/pages/Profile"
import { CreatePost } from "@/pages/CreatePost"
import { IRoute } from "@/router/router.interface"

export const authRoutes: IRoute[] = [
    { path: 'create-post', element: CreatePost },
    { path: 'profile', element: Profile},
]