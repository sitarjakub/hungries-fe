import { PayloadAction, createSlice } from '@reduxjs/toolkit'

interface User {
    id: string | undefined
}

const initialState: User = {
    id: undefined
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setCurrentUser: (state, action: PayloadAction<User>) => {
            state.id = action.payload.id
        },
        removeCurrentUser: (state) => {
            state.id = undefined
        }
    },
})

export const { setCurrentUser, removeCurrentUser } = userSlice.actions
export default userSlice.reducer
