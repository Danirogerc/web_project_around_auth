import { useState, useContext, useEffect } from "react";
import { CurrentUserContext } from "../../../../contexts/CurrentUserContext";

export default function EditProfile() {
  const { currentUser, handleUpdateUser } = useContext(CurrentUserContext);

  const [name, setName] = useState(currentUser?.name ?? "");
  const [description, setDescription] = useState(currentUser?.about ?? "");

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name ?? "");
      setDescription(currentUser.about ?? "");
    }
  }, [currentUser]);

  const handleNameChange = (event) => {
    setName(event.target.value);
  };

  const handleDescriptionChange = (event) => {
    setDescription(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleUpdateUser({ name, about: description });
  };

  return (
    <form
      className="popup__form popup__form_type_edit"
      name="profile-form"
      id="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__label">
        <input
          className="popup__input popup__input-name"
          id="owner-name"
          maxLength="40"
          minLength="2"
          name="userName"
          placeholder="Nombre"
          required
          type="text"
          value={name}
          onChange={handleNameChange}
        />
        <span
          className="popup__error popup__error_type_name"
          id="owner-name-error"
        />
      </label>
      <label className="popup__label">
        <input
          className="popup__input popup__input-work"
          id="owner-description"
          maxLength="200"
          minLength="2"
          name="userDescription"
          placeholder="Acerca de mí"
          required
          type="text"
          value={description}
          onChange={handleDescriptionChange}
        />
        <span
          className="popup__error popup__error_type_work"
          id="owner-description-error"
        />
      </label>
      <button className="popup__button-container" type="submit">
        <span className="popup__button">Guardar</span>
      </button>
    </form>
  );
}
