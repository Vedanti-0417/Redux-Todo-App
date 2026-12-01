import { createSlice } from '@reduxjs/toolkit';

const themeSlice = createSlice({
    name: 'theme',
    initialState: { name: 'forest', image: null, cat: 'snow', sound: true },
    reducers: {
        setTheme: (state, action) => {
            state.name = action.payload;
        },
        toggleSound: (state) => {
            state.sound = !state.sound;
        },
        setCat: (state, action) => {
            state.cat = action.payload;
        },
        setCustomImage: (state, action) => {
            state.image = action.payload;
            state.name = 'custom';
        },
        removeCustomImage: (state) => {
            state.image = null;
            if (state.name === 'custom') state.name = 'forest';
        },
    },
});

export const { setTheme, setCat, toggleSound, setCustomImage, removeCustomImage } = themeSlice.actions;
export const selectTheme = (state) => state.theme;
export default themeSlice.reducer;
