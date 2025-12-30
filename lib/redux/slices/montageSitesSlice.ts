import { createSlice } from "@reduxjs/toolkit";

export interface MontageSitesState {
    selected: string | null;
}

const initialState: MontageSitesState = {
    selected: null,
};

const montageSitesSlice = createSlice({
    name: "montage-sites",
    initialState,
    reducers: {
        setSelectedMontageSite(state, action) {
            state.selected = action.payload;
        },
    },
})

export default montageSitesSlice.reducer;