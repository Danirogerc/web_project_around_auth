import { useState, useEffect, useRef } from "react";
import { CurrentUserContext } from "../contexts/CurrentUserContext.js";
import { api } from "../utils/api.js";
import Header from "./Header/Header.jsx";
import Main from "./Main/Main.jsx";
import Footer from "./Footer/Footer.jsx";
import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute } from "../utils/auth.js";
import SignIn from "./Auth/SignIn.jsx";
import SignUp from "./Auth/SignUp.jsx";
const [isCheckingAuth, setIsCheckingAuth] = useState(true);
const [isAuthorized, setIsAuthorized] = useState(false);
function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [popup, setPopup] = useState(null);
  const [cards, setCards] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const currentUserIdRef = useRef(null);

  useEffect(() => {
    api
      .getUserInfo()
      .then((userData) => {
        setCurrentUser(userData);
        setIsAuthorized(true);
      })
      .catch((err) => {
        console.error("Error fetching user:", err);
        setIsAuthorized(false);
      })
      .finally(() => setIsCheckingAuth(false));
  }, []);

  useEffect(() => {
    if (currentUser) {
      currentUserIdRef.current = currentUser._id;
      api
        .getInitialCards()
        .then((cardsData) => {
          const userId = currentUser._id;
          const transformedCards = cardsData.map((card) => ({
            ...card,
            isLiked:
              card.likes?.some(
                (like) =>
                  (typeof like === "string" ? like : like._id) === userId,
              ) || false,
          }));
          setCards(transformedCards);
          setIsLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching data:", err);
          setIsLoading(false);
        });
    }
  }, [currentUser]);

  const handleOpenPopup = (popupData) => setPopup(popupData);
  const handleClosePopup = () => setPopup(null);

  const handleUpdateUser = (data) => {
    api
      .updateUserInfo(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((err) => console.error("Error updating user:", err));
  };

  const handleUpdateAvatar = (data) => {
    api
      .updateAvatar(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((err) => console.error("Error updating avatar:", err));
  };

  const handleAddPlaceSubmit = (cardData) => {
    api
      .addCard({ name: cardData.name, link: cardData.link })
      .then((newCard) => {
        setCards((prev) => [{ ...newCard, isLiked: false }, ...prev]);
        handleClosePopup();
      })
      .catch((err) => console.error("Error adding card:", err));
  };

  const handleCardDelete = (cardId) => {
    api
      .deleteCard(cardId)
      .then(() => {
        setCards((prev) => prev.filter((card) => card._id !== cardId));
      })
      .catch((err) => console.error("Error deleting card:", err));
  };

  const handleCardLike = (card) => {
    const isCurrentlyLiked = Boolean(card.isLiked);
    const nextLiked = !isCurrentlyLiked;

    setCards((prev) =>
      prev.map((c) => (c._id === card._id ? { ...c, isLiked: nextLiked } : c)),
    );

    const promise = isCurrentlyLiked
      ? api.removeLike(card._id)
      : api.addLike(card._id);

    promise
      .then((updatedCard) => {
        const userId = currentUserIdRef.current;
        let isLikedFromApi = nextLiked;
        if (userId != null && Array.isArray(updatedCard.likes)) {
          const found = updatedCard.likes.some((like) => {
            const likeId = typeof like === "string" ? like : like?._id;
            return likeId === userId;
          });
          isLikedFromApi = found;
        }
        setCards((prev) =>
          prev.map((c) =>
            c._id === card._id
              ? { ...updatedCard, isLiked: isLikedFromApi }
              : c,
          ),
        );
      })
      .catch((err) => {
        console.error("Error toggling like:", err);
        setCards((prev) =>
          prev.map((c) =>
            c._id === card._id ? { ...c, isLiked: isCurrentlyLiked } : c,
          ),
        );
      });
  };

  return (
    <CurrentUserContext.Provider
      value={{ currentUser, handleUpdateUser, handleUpdateAvatar }}
    >
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/"
          element={
            <ProtectedRoute
              isCheckingAuth={isCheckingAuth}
              isAuthorized={isAuthorized}
            >
              <div className="page page__content">
                <Header />
                <Main
                  popup={popup}
                  onOpenPopup={handleOpenPopup}
                  onClosePopup={handleClosePopup}
                  cards={cards}
                  isLoading={isLoading}
                  onCardLike={handleCardLike}
                  onCardDelete={handleCardDelete}
                  onAddPlaceSubmit={handleAddPlaceSubmit}
                />
                <Footer />
              </div>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/signin" replace />} />
      </Routes>
    </CurrentUserContext.Provider>
  );
}

export default App;
