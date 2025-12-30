import { configureStore, Reducer } from "@reduxjs/toolkit";
import mediaSlice, { MediaState } from "./slices/mediaSlice";
import montageSitesSlice, { MontageSitesState } from "./slices/montageSitesSlice";

export function makeStore(preloadedState?: {

}) {
    return configureStore({
        reducer: {
            media: mediaSlice as Reducer<MediaState>,
            montageSites: montageSitesSlice as Reducer<MontageSitesState>,
        },
        preloadedState
    });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];