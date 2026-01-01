import { useState } from "react";
import type { Photo } from "../redux/photosSlice";

// a file that controls the modal to display photo information
const usePhotoInfo = () => {
  const [info, setInfo] = useState<Photo | null>(null);

  return { info, setInfo };
};

export default usePhotoInfo;
