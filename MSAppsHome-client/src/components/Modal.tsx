import "../App.css";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
};

const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="Modal" onClick={onClose}>
      <div className="ModalContent" onClick={(e) => e.stopPropagation()}>
        <div className="ModalHeader">
          <h2>{title}</h2>
          <button className="CloseBtn" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="ModalBody">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
