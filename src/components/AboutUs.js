import icon from "../icons/icon.png";
import aboutImg from "../images/wrk.png";

function AboutUs() {
  return (
    <section className="about">
      {/* полноширинная плашка с фоном и скруглением */}
      <div className="about__wrap">
        {/* контент на 1180px внутри плашки */}
        <div className="container about__inner">
          <div className="about__content">
            <h2 className="about__title">
              ABOUT <em>US</em>
            </h2>

            <p className="about__text">
              Founded in Dubai in 2025, WorkFi was born from a vision shared by
              a global team of specialists from Europe, the United States, and
              China. We are blockchain engineers, designers, and strategists who
              believe freelancers deserve a fair, borderless, and transparent
              economy.
            </p>

            <p className="about__text">
              Having seen the flaws of traditional platforms — high fees,
              blocked accounts, payment risks — we decided to create WorkFi: a
              decentralized alternative where freelancers and clients
              collaborate on equal terms, with smart contracts, instant
              payments, and DAO governance at the core.
            </p>

            <div className="about__actions">
              <a href="/about" className="btn btn--primary">
                Learn More
              </a>

              <button className="btn btn--secondary">
                <span className="about__btn-icon">
                  <img src={icon} alt="" />
                </span>
                <a
                  href="/whitepaper.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about__btn-text"
                >
                  Whitepaper
                </a>
              </button>
            </div>
          </div>

          <div className="about__image">
            <img src={aboutImg} alt="About WorkFi" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
