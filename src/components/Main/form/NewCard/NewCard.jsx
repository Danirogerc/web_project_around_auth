function NewCard({ onSave }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const cardData = {
      name: form.cardTitle.value.trim(),
      link: form.cardLink.value.trim(),
    };
    if (onSave) {
      onSave(cardData);
    }
  };

  return (
    <form
      className="popup__form popup__form_type_add"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className="popup__input popup__input-name"
        type="text"
        name="cardTitle"
        placeholder="Título"
        required
      />
      <span className="popup__error popup__error_type_cardTitle"></span>

      <input
        className="popup__input popup__input-link"
        type="url"
        name="cardLink"
        placeholder="Enlace a la imagen"
        required
      />
      <span className="popup__error popup__error_type_cardLink"></span>

      <button className="popup__button-container" type="submit">
        <span className="popup__button">Crear</span>
      </button>
    </form>
  );
}

export default NewCard;
