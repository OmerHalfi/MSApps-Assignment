import type usePhotoInfo from "../hooks/usePhotoInfo";
import Modal from "./Modal";

function InfoModal({ info, setInfo }: ReturnType<typeof usePhotoInfo>) {
  return (
    <Modal isOpen={info !== null} onClose={() => setInfo(null)} title="photo info">
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div>views: {info?.views}</div>
        <div>likes: {info?.likes}</div>
        <div>downloads: {info?.downloads}</div>
        <div>collections: {info?.collections}</div>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <button onClick={() => setInfo(null)}>Confirm</button>
      </div>
    </Modal>
  );
}

export default InfoModal;
