import headerLogo from "../../assets/images/header__logo.png";

function Header() {
  return (
    <>
      {/* Header Section */}
      <header className="header">
        <div className="header__container">
          <img
            src={headerLogo}
            className="header__logo"
            alt="Logo de Around the US"
          />
        </div>
      </header>
    </>
  );
}

export default Header;
