import { createPortal } from "react-dom";

function Modal({ closeModal }) {
  return createPortal(
    <div className="modal">
      <h2>Welcome to React Day 28!</h2>

      <p>This is React Portal.</p>

      <button onClick={closeModal}>
        Close Modal
      </button>
    </div>,
    document.getElementById("portal-root")
  );
}

export default Modal;