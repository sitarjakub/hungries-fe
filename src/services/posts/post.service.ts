import {
    IComment,
    ICreatePostResponse,
    IPost,
    IPostData,
    IPostsFilter,
    IPostsResponse,
} from '@/services/posts/posts.interface'
import { requestsAuth } from '@/services/http.auth'
import { requests } from '@/services/http.no-auth'

const APIURL = import.meta.env.VITE_API_URL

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
    getPostPicture: (postId: string): string => {
        return `${APIURL}/posts/${postId}/photo`
    },
    uploadPostPicture: (postId: string, picture: File) => {
        const formData = new FormData()
        formData.append('upload', picture)
        return requestsAuth.postFile(
            `posts/${postId}/photo`,
            formData as FormData
        )
    },
    postComment: (postId: string, content: string): Promise<IComment> => {
        return requestsAuth.post(`posts/${postId}/comments`, { content })
    },
    likePost: (postId: string): Promise<IPost> => {
        return requestsAuth.post(`posts/${postId}/like`)
    },
    deletePost: (postId: string): Promise<{ message: string }> => {
        return requestsAuth.delete(`posts/${postId}`)
    },
}
