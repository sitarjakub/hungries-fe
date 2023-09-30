import { combineReducers } from '@reduxjs/toolkit'
import userReducer from '@/redux/user/userSlice'
import openedPostReducer from '@/redux/openedPost/openedPostSlice'

export const rootReducer = combineReducers({
    user: userReducer,
    openedPost: openedPostReducer,
})

export type RootState = ReturnType<typeof rootReducer>
