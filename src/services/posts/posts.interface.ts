export interface IComment {
  _id: string
  author: string
  post: string
  content: string
  likes: string[]
  createdAt: number
  _v: number
}

export interface IPostData {
  name: string
  description?: string
  ingredients: string[]
  tags: string[]
}

export interface IPost extends IPostData {
  _id: string
  author: string
  picture?: string
  likes: string[]
  comments: string[]
  createdAt: number
}

export interface IPostsFilter {
  ingredients?: string[]
  author?: string
  verified?: boolean
}

export interface IPostsResponse {
  posts: IPost[]
}
