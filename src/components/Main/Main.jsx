import { useState, useEffect, useContext } from "react";
import profileEditBtn from "../../assets/images/Profile__button-edit.png";
import profileAddBtn from "../../assets/images/Profile__button-add.png";
import Card from "./components/Card";
import NewCard from "./form/NewCard/NewCard";
import EditProfile from "./form/EditProfile/EditProfile";
import EditAvatar from "./form/EditAvatar/EditAvatar";
import Popup from "./Popup/Popup";
import { CurrentUserContext } from "../../contexts/CurrentUserContext";

function Main({
  popup,
  onOpenPopup,
  onClosePopup,
  cards,
  isLoading,
  onCardLike,
  onCardDelete,
  onAddPlaceSubmit,
}) {
  const [profileData, setProfileData] = useState({
    name: "",
    about: "",
    avatar: null,
  });
  const { currentUser } = useContext(CurrentUserContext);

  useEffect(() => {
    if (currentUser) {
      setProfileData({
        name: currentUser.name || "",
        about: currentUser.about || "",
        avatar: currentUser.avatar || null,
      });
    }
  }, [currentUser]);

  const newCardPopup = {
    title: "Nuevo lugar",
    children: <NewCard onSave={onAddPlaceSubmit} />,
  };
  const editProfilePopup = {
    title: "Editar perfil",
    children: <EditProfile />,
  };
  const editAvatarPopup = {
    title: "Cambiar foto de perfil",
    children: <EditAvatar />,
  };

  return (
    <main>
      {/* Profile Section */}
      <section className="profile loaded">
        <div
          className="profile__avatar"
          role="button"
          tabIndex={0}
          onClick={() => onOpenPopup(editAvatarPopup)}
        >
          <img
            src={currentUser?.avatar}
            className="profile__avatar-img"
            alt="Foto de perfil de usuario"
          />
        </div>
        <div className="profile__info">
          <div className="profile__name-container">
            <h1 className="profile__title">{currentUser?.name}</h1>
            <button
              type="button"
              className="profile__edit-button"
              aria-label="Editar perfil"
              onClick={() => onOpenPopup(editProfilePopup)}
            >
              <img
                src={profileEditBtn}
                className="profile__edit-button-img"
                alt="Editar perfil"
              />
            </button>
          </div>
          <p className="profile__subtitle">{currentUser?.about}</p>
        </div>
        <button
          type="button"
          className="profile__add-button"
          aria-label="Agregar foto"
          onClick={() => onOpenPopup(newCardPopup)}
        >
          <img
            src={profileAddBtn}
            className="profile__add-button-img"
            alt="Agregar foto"
          />
        </button>
      </section>

      {/* Card Gallery Section */}
      <section className="elements">
        {isLoading ? (
          <p>Cargando...</p>
        ) : (
          <ul className="cards__list">
            {cards.map((card) => (
              <Card
                key={card._id}
                card={card}
                handleOpenPopup={onOpenPopup}
                onDelete={onCardDelete}
                onLike={onCardLike}
              />
            ))}
          </ul>
        )}
      </section>

      {popup && (
        <Popup onClose={onClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
    </main>
  );
}

export default Main;
