import "../scss/Header.scss";
import logo from "../icons/logo.png";

function Header() {
  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="site-header">
      <div className="container header__inner">
        <a href="/" className="header__logo" aria-label="WorkFi">
          <img src={logo} alt="Logo" />
        </a>

        <nav className="header__nav" aria-label="Main navigation">
          <button
            type="button"
            className="header__link"
            onClick={() => handleNavClick("tokenomics")}
          >
            Tokenomics
          </button>

          <button
            type="button"
            className="header__link"
            onClick={() => handleNavClick("roadmap")}
          >
            Roadmap
          </button>

          <button
            type="button"
            className="header__link"
            onClick={() => handleNavClick("about")}
          >
            About Us
          </button>

          <button
            type="button"
            className="btn btn--primary header__cta"
            onClick={() => handleNavClick("presale")}
          >
            Join Presale
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
