interface Author {
    id: string
    displayName: string
}

export interface IComment {
    id: string
    author: Author
    content: string
    createdAt: string
}

export interface IPost {
    id: string
    name: string
    author: Author
    image?: string
    description?: string
    ingredients: string[]
    likes: string[]
    comments: IComment[]
}
