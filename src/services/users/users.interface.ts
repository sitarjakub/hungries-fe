import { IToken } from '@/services/cookies/cookies.interface'

export interface IUserBrief {
  _id: string
  displayName: string
  profilePic?: string
  verified: boolean
  postsCount: number
  followers: string[]
  following: string[]
}

export interface IUser {
  _id: string
  displayName: string
  email: string
  posts: string[]
  profilePic?: string
  verified: boolean
  following: string[]
  followers: string[]
}

export interface IRegisterData {
  displayName: string
  email: string
  password: string
  profilePic?: string
}

export interface ILoginData {
  email: string
  password: string
}

export interface ILoginResponse {
  user: IUser
  accessToken: IToken
  refreshToken: IToken
}

export interface IRefreshTokensResponse {
  accessToken: IToken
  refreshToken: IToken
}
