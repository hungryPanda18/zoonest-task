import { createSlice } from "@reduxjs/toolkit";

const initialTheme = {
    theme: "#456fff",
    initialRender: true,
    selectedTheme: "#456fff"
}

const themeSlice = createSlice({
    name:'theme',
    initialState: initialTheme,
    reducers: {
        changeTheme(state, actions){
            if(actions.payload === '#456fff') {
                state.theme = '#456fff'
                state.initialRender = false
                state.selectedTheme = '#456fff'
            }
            if(actions.payload === '#32a852') {
                state.theme = '#32a852'
                state.initialRender = false
                state.selectedTheme = '#32a852'
            }
            if(actions.payload === '#27F5B0') {
                state.theme = '#27F5B0'
                state.initialRender = false
                state.selectedTheme = '#27F5B0'
            }
            
            // if(actions.payload === '#abcdef') state.theme = '#abcdef'
            // if(actions.payload === 'blue') state.theme = 'blue'
        }
    }
})

export default themeSlice.reducer;
export const themeActions = themeSlice.actions;