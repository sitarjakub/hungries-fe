import { PayloadAction, createSlice } from '@reduxjs/toolkit'
import { IPost } from '@/services/posts/posts.interface'

interface OpenedPost {
    post?: IPost
    openComments: boolean
}

const initialState: OpenedPost = {
    post: undefined,
    openComments: false,
}

const openedPostSlice = createSlice({
    name: 'openedPost',
    initialState,
    reducers: {
        openPost: (state, action: PayloadAction<OpenedPost>) => {
            state.post = action.payload.post
            state.openComments = action.payload.openComments
        },
        closePost: (state) => {
            state.post = undefined
            state.openComments = false
        },
    },
})

export const { openPost, closePost } = openedPostSlice.actions
export default openedPostSlice.reducer
