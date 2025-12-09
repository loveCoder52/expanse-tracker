import { configureStore } from '@reduxjs/toolkit'
import { expanseSlice } from '../feature/ExpanseSlice'

export const store = configureStore({
    reducer: {
        expanse: expanseSlice.reducer
    }
})