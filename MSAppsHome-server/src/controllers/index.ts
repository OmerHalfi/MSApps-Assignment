import express from "express";
import axios from "axios";

type Hit = {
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

type ExternalApiResponse = {
  total: number;
  totalHits: number;
  hits: Hit[];
};

export const getPhotos = async (req: express.Request, res: express.Response) => {
  try {
    const { page, category, sortBy } = req.query;

    // external api accepts page and page size for pagination
    const external_url = `https://pixabay.com/api/?key=25540812-faf2b76d586c1787d2dd02736&q=${category}&page=${page}&per_page=9`;
    let photos = (await axios.get<ExternalApiResponse>(external_url)).data.hits;

    if (typeof sortBy === "string") photos = sort(sortBy, photos);

    res.status(200).json(photos);
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: e });
  }
};

function sort(param: string, arr: Hit[]) {
  switch (param) {
    case "id":
      return arr.sort((a, b) => a.id - b.id);
    // ... sort by more attributes
    default:
      return arr;
  }
}
