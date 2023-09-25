import { PayloadAction, createSlice } from '@reduxjs/toolkit'

interface User {
    id: string | undefined
    profilePic: string | undefined
}

const initialState: User = {
    id: undefined,
    profilePic: undefined,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setCurrentUser: (state, action: PayloadAction<User>) => {
            state.id = action.payload.id
            state.profilePic = action.payload.profilePic
        },
        removeCurrentUser: (state) => {
            state.id = undefined
            state.profilePic = undefined
        },
    },
})

export const { setCurrentUser, removeCurrentUser } = userSlice.actions
export default userSlice.reducer
