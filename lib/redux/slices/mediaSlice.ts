import { MediaCollection } from "@/enums/MediaCollection";
import { createSlice } from "@reduxjs/toolkit";

export interface MediaState {
    images: Record<MediaCollection, string>;
}

const initialState: MediaState = {
    images: Object.fromEntries(Object.values(MediaCollection).map((collectionName) => [collectionName, ''])) as Record<MediaCollection, string>,
};

const mediaSlice = createSlice({
    name: "media",
    initialState,
    reducers: {

    },
})

export default mediaSlice.reducer;