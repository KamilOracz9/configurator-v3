import { configureStore, Reducer } from "@reduxjs/toolkit";
import todosSlice from "./slices/todosSlice";

export function makeStore(preloadedState?: {

}) {
    return configureStore({
        reducer: {
            todos: todosSlice as Reducer<any>,
        },
        preloadedState
    });
}

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];