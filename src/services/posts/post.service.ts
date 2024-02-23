import {
  IComment,
  ICommentsResponse,
  IPost,
  IPostData,
  IPostsFilter,
  IPostsResponse,
} from '@/services/posts/posts.interface'
import { requestsAuth } from '@/services/http.auth'
import { requests } from '@/services/http.no-auth'
import { ITag } from '@/services/tags/tags.interface.ts'

const APIURL = import.meta.env.VITE_API_URL

export const PostService = {
  createPost: (data: IPostData): Promise<IPost> => {
    return requestsAuth.post('posts', data)
  },
  getPosts: (data: IPostsFilter): Promise<IPostsResponse> => {
    const endpoint = `posts?${
      data.page !== undefined ? `page=${data.page}&` : ''
    }${
      data.ingredients && data.ingredients.length > 0
        ? `ingredients=${data.ingredients.join(',')}&`
        : ''
    }${data.author ? `author=${data.author}&` : ''}${
      data.verified ? `verifiedOnly=${data.verified}&` : ''
    }${data.limit !== undefined ? `limit=${data.limit}` : ''}`

    return requests.get(endpoint)
  },
  getSinglePost: (postId: string): Promise<IPost> => {
    return requests.get(`posts/${postId}`)
  },
  getPostPicture: (postId: string, timeStamp?: number): string => {
    return `${APIURL}posts/${postId}/picture${
      timeStamp !== undefined ? `?timestamp=${timeStamp}` : ''
    }`
  },
  uploadPostPicture: (postId: string, picture: File) => {
    const formData = new FormData()
    formData.append('upload', picture)
    return requestsAuth.postFile(
      `posts/${postId}/picture`,
      formData as FormData
    )
  },
  getPostComments: (
    postId: string,
    page?: number,
    limit?: number
  ): Promise<ICommentsResponse> => {
    return requests.get(
      `posts/${postId}/comments?${page !== undefined ? `page=${page}&` : ''}${
        limit !== undefined ? `limit=${limit}` : ''
      }`
    )
  },
  postComment: (postId: string, content: string): Promise<IComment> => {
    return requestsAuth.post(`posts/${postId}/comments`, { content })
  },
  likeComment: (commentId: string): Promise<IComment> => {
    return requestsAuth.post(`comments/${commentId}/like`)
  },
  deleteComment: (commentId: string): Promise<IComment> => {
    return requestsAuth.delete(`comments/${commentId}`)
  },
  likePost: (postId: string): Promise<IPost> => {
    return requestsAuth.post(`posts/${postId}/like`)
  },
  deletePost: (postId: string): Promise<IPost> => {
    return requestsAuth.delete(`posts/${postId}`)
  },
  getPostsTags: (postId: string): Promise<ITag[]> => {
    return requests.get(`posts/${postId}/tags`)
  },
  updatePost: (postId: string, data: IPostData): Promise<IPost> => {
    return requestsAuth.put(`posts/${postId}`, data)
  },
}
