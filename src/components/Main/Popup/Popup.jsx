import { useEffect } from "react";
import closeIcon from "../../../assets/images/popup__cerrar.png";

function Popup(props) {
  const { onClose, title, children } = props;

  useEffect(() => {
    function handleEsc(evt) {
      if (evt.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div className="popup">
      <div className="popup__overlay" onClick={onClose} />
      <div
        className={`popup__content ${!title ? "popup__container_type_image" : ""}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Close modal"
          className={`popup__close ${!title ? "popup__close_type_image" : ""}`}
          type="button"
          onClick={onClose}
        >
          <img className="popup__close-img" src={closeIcon} alt="Cerrar" />
        </button>

        {title && <h3 className="popup__title">{title}</h3>}

        {children}
      </div>
    </div>
  );
}

export default Popup;
