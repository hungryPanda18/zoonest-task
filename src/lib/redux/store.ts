import { configureStore } from '@reduxjs/toolkit';

import toggleSlice from '../redux/toggleSlice';
import toggleMSlice from '../redux/toggleMSlice';
import toggleProfileSlice from "./toggleProfileSlice";
import themeSlice from "./themeSlice";
import toggleTheme from './toggleTheme';
import toggleModal from './addListSlice';
import addTask from './addTaskSlice'

const store = configureStore({
    reducer: {
        sidebar: toggleSlice,
        mobilebar: toggleMSlice,
        profilebar: toggleProfileSlice,
        theme: themeSlice,
        themebar: toggleTheme,
        modal: toggleModal,
        task: addTask
    }
})

export default store;
export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;