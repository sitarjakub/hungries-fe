export interface IComment {
    _id: string
    author: string
    content: string
}

export interface IPostData {
    name: string
    description?: string
    ingredients: string[]
}

export interface IPost extends IPostData {
    _id: string
    author: string
    imagePath: string
    likes: string[]
    comments: IComment[]
}

export interface IPostsFilter {
    ingredients?: string[]
    author?: string
}

export interface IPostsResponse {
    posts: IPost[]
}
