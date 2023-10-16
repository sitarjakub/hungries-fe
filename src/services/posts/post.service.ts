import {
    ICreatePostResponse,
    IPostData,
} from '@/services/posts/posts.interface'
import { requestsAuth } from '../http.auth'

export const PostService = {
    createPost: (data: IPostData): Promise<ICreatePostResponse> => {
        return requestsAuth.post('posts', data)
    },
}
