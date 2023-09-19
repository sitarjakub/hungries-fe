interface Author {
    id: string
    email: string
}

export interface Post {
    id: string
    name: string
    author: Author
    image?: string
    description?: string
    ingredients: string[]
}