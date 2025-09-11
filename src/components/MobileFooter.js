// src/components/MobileFooter.jsx
import PropTypes from "prop-types";
import logo from "../icons/logo.png"; // подставь свой путь
import "../scss/MobileFooter.scss";

export default function MobileFooter({
  linksLeft = [
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "About Us", href: "/about" },
  ],
  linksLegal = [
    { label: "Terms of Use", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  onSubscribe,
}) {
  const submit = (e) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email")?.toString().trim();
    if (email && onSubscribe) onSubscribe(email);
  };

  return (
    <footer className="mfooter" role="contentinfo">
      <div className="mfooter__wrap">
        {/* меню */}
        <nav className="mfooter__nav" aria-label="Footer">
          {linksLeft.map((l) => (
            <a key={l.href} href={l.href} className="mfooter__link">
              {l.label}
            </a>
          ))}
          {linksLegal.map((l) => (
            <a key={l.href} href={l.href} className="mfooter__link">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="email">
          email:
          <br /> info@workfi.tech
        </div>

        {/* дисклеймер */}
        <p className="mfooter__disc">
          Disclaimer: WorkFi (WRK) is a utility token and does not represent
          equity, securities, or financial instruments. Participation in token
          sales involves risk. Please read our Terms of Use and Privacy Policy
          carefully. WorkFi is operated by Mechtek Ltd, Seychelles.
        </p>

        {/* подписка */}
        <div className="mfooter__sub">
          <h3 className="mfooter__title">
            Be the first to know! Get the latest WorkFi updates, presale news,
            and exclusive community insights
          </h3>

          <form className="mfooter__form" onSubmit={submit}>
            <input
              id="mfooter-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Your email here..."
              required
              className="mfooter__input"
            />
            <button className="btn btn--primary mfooter__btn">Subscribe</button>
          </form>
        </div>

        {/* нижняя часть */}
        <div className="mfooter__bottom">
          <div className="mfooter__brand">
            <img src={logo} width="79" height="26" alt="" aria-hidden="true" />
          </div>
          <div className="mfooter__tagline">
            Decentralizing the Future of Freelance Work
          </div>
          <div className="mfooter__copy">
            © 2025 WorkFi. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

MobileFooter.propTypes = {
  linksLeft: PropTypes.array,
  linksLegal: PropTypes.array,
  onSubscribe: PropTypes.func,
};
