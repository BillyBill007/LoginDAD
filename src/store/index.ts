import { configureStore } from '@reduxjs/toolkit'
import authReducer from './authSlice'

export const store = configureStore({
  reducer: {
    authenticator: authReducer,
  },
})

// Types para Typescript
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch