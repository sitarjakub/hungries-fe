import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { IPost } from '@/services/posts/posts.interface'

interface OpenedPost {
    post?: IPost
    openComments: boolean
    updatePosts?: () => void
}

const initialState: OpenedPost = { openComments: false }

const openedPostSlice = createSlice({
    name: 'openedPost',
    initialState,
    reducers: {
        openPost: (state, action: PayloadAction<OpenedPost>) => {
            state.post = action.payload.post
            state.openComments = action.payload.openComments
            state.updatePosts = action.payload.updatePosts
        },
        closePost: (state) => {
            state.post = undefined
            state.openComments = false
            state.updatePosts = undefined
        },
    },
})

export const { openPost, closePost } = openedPostSlice.actions
export default openedPostSlice.reducer
