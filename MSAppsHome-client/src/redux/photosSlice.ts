import { createSlice } from "@reduxjs/toolkit";

export type Photo = {
  id: number;
  pageURL: string;
  type: string;
  tags: string;
  previewURL: string;
  previewWidth: number;
  previewHeight: number;
  webformatURL: string;
  webformatWidth: number;
  webformatHeight: number;
  largeImageURL: string;
  imageWidth: number;
  imageHeight: number;
  imageSize: number;
  views: number;
  downloads: number;
  collections: number;
  likes: number;
  comments: number;
  user_id: number;
  user: string;
  userImageURL: string;
  noAiTraining: boolean;
  isAiGenerated: boolean;
  isGRated: boolean;
  isLowQuality: boolean;
  userURL: string;
};

export const photosSlice = createSlice({
  name: "photos",
  initialState: {
    photos: [] as Photo[],
    category: "Animals",
    page: 1,
  },
  reducers: {
    changeCategory: (state, { payload }) => {
      state.category = payload;
      state.page = 1;
    },
    changePhotos: (state, { payload }) => {
      state.photos = payload;
    },
    nextPage: (state) => {
      state.page = state.page + 1;
    },
    prevPage: (state) => {
      if (state.page > 1) state.page = state.page - 1;
    },
  },
});

export const { changeCategory, changePhotos, nextPage, prevPage } = photosSlice.actions;

export default photosSlice.reducer;
