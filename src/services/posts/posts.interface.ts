interface Author {
    _id: string
    displayName: string
    profilePic: boolean
}

export interface IComment {
    _id: string
    author: Author
    content: string
}

export interface IPostData {
    name: string
    description?: string
    ingredients: string[]
}

export interface IPost extends IPostData {
    _id: string
    author: Author
    imagePath: string
    likes: string[]
    comments: IComment[]
}

export interface ICreatePostResponse {
    post: IPost
}

export interface IPostsFilter {
    ingredients?: string[]
    author?: string
}

export interface IPostsResponse {
    posts: IPost[]
}
