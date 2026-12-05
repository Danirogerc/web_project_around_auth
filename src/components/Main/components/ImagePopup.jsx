function ImagePopup(props) {
  const { card } = props;

  return (
    <>
      <img className="popup__image" src={card.link} alt={card.name} />
      <p className="popup__image-caption">{card.name}</p>
    </>
  );
}

export default ImagePopup;
