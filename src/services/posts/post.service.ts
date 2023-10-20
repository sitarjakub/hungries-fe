import {
    ICreatePostResponse,
    IPostData,
    IPostsFilter,
    IPostsResponse,
} from '@/services/posts/posts.interface'
import { requestsAuth } from '@/services/http.auth'
import { requests } from '@/services/http.no-auth'

export const PostService = {
    createPost: (data: IPostData): Promise<ICreatePostResponse> => {
        return requestsAuth.post('posts', data)
    },
    getPosts: (data: IPostsFilter): Promise<IPostsResponse> => {
        return requests.get(
            `posts?${
                data.ingredients
                    ? `ingredients=${data.ingredients.join(',')}&`
                    : ''
            }${data.author ? `author=${data.author}&` : ''}`
        )
    },
}
