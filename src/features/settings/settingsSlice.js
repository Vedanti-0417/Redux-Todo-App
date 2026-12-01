import { createSlice } from '@reduxjs/toolkit';

export const initialSettings = {
    theme: 'mountains', // a THEMES id, or 'custom' for an uploaded photo
    font: 'modern',
    dim: 20, // background dimming, 0-70 (%)
    customImage: null, // data URL of the uploaded photo
};

export const settingsSlice = createSlice({
    name: 'settings',
    initialState: initialSettings,
    reducers: {
        setTheme: (state, action) => {
            state.theme = action.payload;
        },
        setFont: (state, action) => {
            state.font = action.payload;
        },
        setDim: (state, action) => {
            state.dim = action.payload;
        },
        setCustomImage: (state, action) => {
            state.customImage = action.payload;
            state.theme = 'custom';
        },
        removeCustomImage: (state) => {
            state.customImage = null;
            if (state.theme === 'custom') state.theme = 'mountains';
        },
    },
});

export const { setTheme, setFont, setDim, setCustomImage, removeCustomImage } =
    settingsSlice.actions;

export const selectSettings = (state) => state.settings;

export default settingsSlice.reducer;
