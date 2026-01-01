import { useEffect } from "react";
import server from "../config/config";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { changePhotos, type Photo } from "../redux/photosSlice";

const useGetPhotos = () => {
  const { category, page } = useAppSelector((state) => state.photos);
  const dispatch = useAppDispatch();

  // every time the page or category change, http request to get new ones
  useEffect(() => {
    (async () =>
      dispatch(
        changePhotos((await server.get<Photo[]>("/photos", { params: { page, category, sortBy: "id" } })).data)
      ))();
  }, [category, page]);
};

export default useGetPhotos;
