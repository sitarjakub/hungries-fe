interface Author {
    id: string
    email: string
}

export interface IPost {
    id: string
    name: string
    author: Author
    image?: string
    description?: string
    ingredients: string[]
    likes: string[]
}

export interface IError {
    status: 'error'
    message: string
}
