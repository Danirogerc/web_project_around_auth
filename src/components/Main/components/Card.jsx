import { useContext } from "react";
import trashIcon from "../../../assets/images/elements__trash.png";
import corazonIcon from "../../../assets/images/elements__corazon.png";
import corazonActiveIcon from "../../../assets/images/elements__corazon-active.png";
import ImagePopup from "./ImagePopup";
import { CurrentUserContext } from "../../../contexts/CurrentUserContext";

export default function Card(props) {
  const { card, handleOpenPopup, onDelete, onLike } = props;
  const { name, link, owner } = card;
  const isLiked = Boolean(card.isLiked);
  const { currentUser } = useContext(CurrentUserContext);
  const isOwnCard =
    currentUser?._id &&
    (owner === currentUser._id || owner?._id === currentUser._id);

  const imageComponent = {
    title: null,
    children: <ImagePopup card={card} />,
  };

  const handleDeleteClick = () => {
    if (onDelete) {
      onDelete(card._id);
    }
  };

  const handleLikeClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onLike) {
      onLike(card);
    }
  };

  return (
    <li className="element__element">
      <img
        className="element__image"
        src={link}
        alt={name}
        onClick={() => handleOpenPopup(imageComponent)}
      />

      {isOwnCard && (
        <button
          className="element__delete"
          type="button"
          aria-label="Delete"
          onClick={handleDeleteClick}
        >
          <img className="element__delete-icon" src={trashIcon} alt="Delete" />
        </button>
      )}

      <div className="element__info">
        <h2 className="element__title">{name}</h2>
        <button
          className={
            isLiked ? "element__icono element__icono_active" : "element__icono"
          }
          type="button"
          aria-label="Like"
          onClick={handleLikeClick}
        >
          <img
            src={isLiked ? corazonActiveIcon : corazonIcon}
            alt=""
            className="element__icono-img"
          />
        </button>
      </div>
    </li>
  );
}
