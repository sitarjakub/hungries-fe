export interface Post {
    _id: string
    name: string
    ingredients: string[]
    description: string
    author: string
    createdAt: string
    updatedAt: string
    __v: number
}

export interface PostResponse {
    posts: Post[]
}