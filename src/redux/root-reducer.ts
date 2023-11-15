import { combineReducers } from '@reduxjs/toolkit'
import userReducer from '@/redux/user/user-slice.ts'

export const rootReducer = combineReducers({
  user: userReducer,
})

export type RootState = ReturnType<typeof rootReducer>
