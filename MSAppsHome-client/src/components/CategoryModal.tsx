import type useChangeCategory from "../hooks/useChangeCategory";
import { changeCategory } from "../redux/photosSlice";
import { useAppDispatch } from "../redux/hooks";
import Modal from "./Modal";

function CategoryModal({ modalOpen, selectValue, setModalOpen, setSelectValue }: ReturnType<typeof useChangeCategory>) {
  const dispatch = useAppDispatch();

  return (
    <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="select category">
      <label htmlFor="category-select">Category</label>

      <select
        id="category-select"
        value={selectValue}
        onChange={(e) => setSelectValue(e.target.value)}
        style={{ display: "block", marginTop: "0.5rem", width: "100%" }}
      >
        <option value="Animals">Animals</option>
        <option value="Sports">Sports</option>
        <option value="Work">Work</option>
      </select>

      <div style={{ marginTop: "1rem" }}>
        <button
          onClick={() => {
            setModalOpen(false);
            dispatch(changeCategory(selectValue));
          }}
        >
          Confirm
        </button>
      </div>
    </Modal>
  );
}

export default CategoryModal;
