import "./App.css";
import CategoryModal from "./components/CategoryModal";
import InfoModal from "./components/InfoModal";
import useChangeCategory from "./hooks/useChangeCategory";
import useGetPhotos from "./hooks/useGetPhotos";
import usePhotoInfo from "./hooks/usePhotoInfo";
import { nextPage, prevPage } from "./redux/photosSlice";
import { useAppDispatch, useAppSelector } from "./redux/hooks";

function App() {
  useGetPhotos();

  const { modalOpen, setModalOpen, selectValue, setSelectValue } = useChangeCategory();
  const { info, setInfo } = usePhotoInfo();

  const { photos, category, page } = useAppSelector((state) => state.photos);
  const dispatch = useAppDispatch();

  return (
    <div className="MainPage">
      <div className="Title">
        <div>{category}</div>
        <div>page {page}</div>
      </div>
      <div className="Buttons">
        <button onClick={() => dispatch(prevPage())}>prev</button>
        <div>
          <button onClick={() => setModalOpen(true)}>category</button>
        </div>
        <button onClick={() => dispatch(nextPage())}>next</button>
      </div>
      <div className="PhotosContainer">
        {photos.map((p) => (
          <img style={{ cursor: "pointer" }} key={p.id} src={p.previewURL} onClick={() => setInfo(p)} />
        ))}
      </div>

      <CategoryModal
        modalOpen={modalOpen}
        selectValue={selectValue}
        setSelectValue={setSelectValue}
        setModalOpen={setModalOpen}
      />

      <InfoModal info={info} setInfo={setInfo} />
    </div>
  );
}

export default App;
