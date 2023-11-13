export interface IComment {
  _id: string
  author: string
  content: string
  likes: string[]
  createdAt: number
}

export interface IPostData {
  name: string
  description?: string
  ingredients: string[]
}

export interface IPost extends IPostData {
  _id: string
  author: string
  picture: string
  likes: string[]
  comments: string[]
}

export interface IPostsFilter {
  ingredients?: string[]
  author?: string
}

export interface IPostsResponse {
  posts: IPost[]
}
