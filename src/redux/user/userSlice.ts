import { PayloadAction, createSlice } from '@reduxjs/toolkit'

interface User {
  _id?: string
  displayName?: string
  email?: string
  profilePic?: string
  posts?: string[]
  verified?: boolean
}

const initialState: User = {
  _id: undefined,
  displayName: undefined,
  email: undefined,
  profilePic: undefined,
  posts: undefined,
  verified: undefined,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User>) => {
      state._id = action.payload._id
      state.displayName = action.payload.displayName
      state.email = action.payload.email
      state.profilePic = action.payload.profilePic
      state.posts = action.payload.posts
      state.verified = action.payload.verified
    },
    removeCurrentUser: (state) => {
      state._id = undefined
      state.displayName = undefined
      state.email = undefined
      state.profilePic = undefined
      state.posts = undefined
      state.verified = undefined
    },
  },
})

export const { setCurrentUser, removeCurrentUser } = userSlice.actions
export default userSlice.reducer
