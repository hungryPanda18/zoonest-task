import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    themebar: false
}

const toggleThemebarSlice = createSlice({
    name: 'themebar',
    initialState: initialState,
    reducers: {
        toggleTheme(state) {
            state.themebar = !state.themebar
        }
    }
})

export default toggleThemebarSlice.reducer;
export const toggleThemebarAction = toggleThemebarSlice.actions;