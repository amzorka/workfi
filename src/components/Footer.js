import "../scss/Footer.scss";
import logo from "../icons/logo.png"; // 79 × 26 (замени путь/формат под свой файл)

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Левый блок */}
        <div className="footer__brand">
          <div className="email">
            email:
            <br /> info@workfi.tech
          </div>
          <img
            src={logo}
            width="79"
            height="26"
            alt="WorkFi"
            className="footer__logo"
          />
          <p className="footer__tagline">
            Decentralizing the Future of Freelance Work
          </p>
          <p className="footer__copy">© 2025 WorkFi. All rights reserved.</p>
        </div>

        {/* Меню */}
        <nav className="footer__nav" aria-label="Footer navigation">
          <ul className="footer__list">
            <li>
              <a href="#tokenomics">Tokenomics</a>
            </li>
            <li>
              <a href="#roadmap">Roadmap</a>
            </li>
            <li>
              <a href="#about">About Us</a>
            </li>
            <li>
              <a
                href="/Terms of use.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms of Use
              </a>
            </li>
            <li>
              <a
                href="/Privacy Policy.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Privacy Policy
              </a>
            </li>
          </ul>
        </nav>

        {/* Правый блок */}
        <div className="footer__right">
          <p className="footer__disclaimer">
            Disclaimer: WorkFi (WRK) is a utility token and does not represent
            equity,
            <br /> securities, or financial instruments. Participation in token
            sales involves risk.
            <br /> Please read our Terms of Use and Privacy Policy carefully.
            WorkFi is operated by
            <br /> Mechtek Ltd, Seychelles
          </p>

          <div className="footer__subscribe">
            <p className="footer__subscribe-title">
              Be the first to know! Get the latest WorkFi updates, presale news,
              and <br /> exclusive community insights
            </p>

            <form className="footer__form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                className="footer__input"
                placeholder="Your email here..."
                aria-label="Email"
                required
              />
              <button className="btn btn--primary footer__btn" type="submit">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
