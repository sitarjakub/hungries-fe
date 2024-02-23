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
  page?: number
  ingredients?: string[]
  author?: string
  verified?: boolean
  limit?: number
}

export interface IPostsResponse {
  posts: IPost[]
  page: number
  totalPage: number
}

export interface ICommentsResponse {
  comments: IComment[]
  page: number
  totalPage: number
}
