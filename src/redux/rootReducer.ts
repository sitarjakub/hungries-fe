import { combineReducers } from '@reduxjs/toolkit'
import userReducer from '@/redux/user/userSlice'

export const rootReducer = combineReducers({
    user: userReducer,
})

export type RootState = ReturnType<typeof rootReducer>
