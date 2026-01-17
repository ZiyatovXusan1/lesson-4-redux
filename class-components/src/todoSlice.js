import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    todos: [],
    isLoading: false,
    error: null
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {},

    

    extraReducers: ( builder ) => {
        builder.addCase(getAllTodos.pending, (state) => {
            state.isLoading = true;
        })
        .addCase(getAllTodos.fulfilled, (state, action) => {
            state.todos = action.payload;
        })
        .addCase(getAllTodos.rejected, (state) => {
            state.error = 'fetch error'
        })
    }
})