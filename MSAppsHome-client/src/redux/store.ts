import { configureStore } from "@reduxjs/toolkit";
import photosReducer from "./photosSlice";

const store = configureStore({
  reducer: {
    photos: photosReducer,
  },
});

export type Store = typeof store;
export type RootState = ReturnType<Store["getState"]>;
export type AppDispatch = Store["dispatch"];

export default store;
