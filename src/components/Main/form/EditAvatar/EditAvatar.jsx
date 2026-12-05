import { useRef, useContext } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

export default function EditAvatar() {
  const { handleUpdateAvatar } = useContext(CurrentUserContext);
  const avatarInputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    handleUpdateAvatar({
      avatar: avatarInputRef.current.value,
    });
  };

  return (
    <form
      className="popup__form popup__form_type_avatar"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        ref={avatarInputRef}
        className="popup__input popup__input-avatar"
        type="url"
        name="avatar"
        placeholder="Enlace a la imagen"
        required
      />
      <span className="popup__error popup__error_type_avatar" />

      <button className="popup__button-container" type="submit">
        <span className="popup__button">Guardar</span>
      </button>
    </form>
  );
}
