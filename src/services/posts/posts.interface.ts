interface Author {
    id: string
    displayName: string
}

export interface IComment {
    id: string
    author: Author
    content: string
}

export interface IPostData {
    name: string
    author: Author
    image?: string
    description?: string
    ingredients: string[]
}

export interface IPost extends IPostData {
    id: string
    likes: string[]
    comments: IComment[]
}

export interface ICreatePostResponse {
    post: IPost
}
