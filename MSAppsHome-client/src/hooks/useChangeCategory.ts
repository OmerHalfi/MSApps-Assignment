import { useState } from "react";

// a file that controls the modal to change category
const useChangeCategory = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [selectValue, setSelectValue] = useState<string>("");

  return { modalOpen, setModalOpen, selectValue, setSelectValue };
};

export default useChangeCategory;
