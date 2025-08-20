import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    mobilebar: true
}

const toggleMSlice = createSlice({
    name: 'mobilebar',
    initialState: initialState,
    reducers: {
        toggleMobilebar(state) {
            state.mobilebar = !state.mobilebar
        }
    }
})

export default toggleMSlice.reducer;
export const mobilebarAction = toggleMSlice.actions;