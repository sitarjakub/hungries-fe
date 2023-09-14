import { request } from "../api.service"
import { PostResponse } from "./posts.interface"

export const PostsService = {
    getAllPosts: (): Promise<PostResponse> => {
        return request.get('posts')
    }
}