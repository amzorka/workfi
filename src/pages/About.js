import "../scss/About.scss";
import Header from "../components/Header";
import Footer from "../components/Footer";
import aboutImg from "../images/About.png";
import { useMobile } from "../hooks/useMobile.js";
import MobileFooter from "../components/MobileFooter.js";

import DecorativeEllipse from "../components/DecorativeEllipse";
import "../scss/decorative-ellipse.scss";

export default function About() {
  const isMobile = useMobile();

  return (
    <>
      <Header />

      <section className="about-page">
        <div className="container about-page__inner">
          <div className="about-page__left">
            {/* H6 — “About Us” */}
            <div className="about-page__eyebrow">About Us</div>

            {/* H3 — “The WorkFi Story” */}
            <h2 className="about-page__pretitle">The WorkFi Story</h2>

            {/* H1 — “WHO WE ARE?” (второе слово — курсив и цвет) */}
            <h1 className="about-page__title">
              WHO <em>WE ARE?</em>
            </h1>

            {/* Текстовый блок */}
            <div className="about-page__text">
              <p>
                WorkFi is an international blockchain startup legally
                incorporated in Seychelles under Mechtek Ltd, bringing together
                top specialists from Europe, the United States, and China. We
                are engineers, designers, and strategists united by one mission:
                to redefine freelancing for the Web3 era.
              </p>
              <p>
                Our team has lived and worked across the global gig economy.
                We’ve seen how talented professionals are exploited by
                centralized platforms: high commissions, delayed payouts, opaque
                rules, and sudden bans that ruin years of hard work. We’ve also
                spoken with companies frustrated by the lack of trust,
                transparency, and accountability when hiring freelancers abroad.
              </p>
              <p>
                WorkFi was born out of this frustration — and out of a vision
                for a fairer, decentralized future.
              </p>
            </div>
          </div>

          <div className="about-page__right">
            <img src={aboutImg} width="486" height="486" alt="WorkFi office" />
          </div>
        </div>
        <DecorativeEllipse size={700} top={-85} left={-190} />

        <DecorativeEllipse size={700} bottom={204} right={-184} />
      </section>
      {/* Блоки-истории (повторяющиеся секции) */}
      <section className="about-page about-page--sections">
        <div className="container">
          {/* 1 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              HOW IT <em>STARTED</em>
            </h3>
            <ul className="about-page__list">
              <li>
                The seeds of WorkFi were planted in 2025, when our founder,
                Trevor Malcolm Gedeon, brought together a small group of
                blockchain developers and consultants in Seychelles. Their
                backgrounds were diverse:
              </li>
              <li>
                A German engineer who had lost thousands to excessive fees on
                Upwork.
              </li>
              <li>
                A Chinese designer who had waited weeks for PayPal cross-border
                payments.
              </li>
              <li>
                An American consultant whose Fiverr account was banned
                overnight, erasing years of reputation.
              </li>
              <li>
                These real stories convinced us that the freelance economy was
                booming, but the infrastructure was broken.
              </li>
            </ul>
            <DecorativeEllipse size={700} bottom={1733} right={-184} />
          </div>

          {/* 2 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              FROM IDEA <em>TO EXECUTION</em>
            </h3>

            <ul className="about-page__list">
              <li>
                What started as sketches on whiteboards in shared offices in
                Mahé, Seychelles, quickly grew into late-night coding sessions,
                prototypes of escrow contracts on TRON, and endless debates
                about governance and fairness.
              </li>
              <li>
                By mid-2025, we secured our first angel investors — former
                freelancers turned crypto entrepreneurs who had themselves
                suffered from Web2 platforms. Their support allowed us to:
              </li>
              <li>Build the first working escrow prototype.</li>
              <li>
                Design the concept of WorkNFTs — on-chain portfolios that can
                never be deleted.
              </li>
              <li>
                Prepare the foundation for a DAO-governed community, where the
                platform belongs to users, not shareholders.
              </li>
            </ul>
          </div>

          {/* 3 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              OUR GLOBAL <em>DNA</em>
            </h3>

            <ul className="about-page__list">
              <li className="about-page__para">
                Unlike traditional startups, WorkFi was international from day
                one.
              </li>
              <li className="about-page__para">
                From Europe, we brought in blockchain engineers specializing in
                DeFi security. <br /> From the US, growth marketers and
                community builders with Silicon Valley expertise.
                <br /> From China, world-class UI/UX designers.
                <br /> From Seychelles, our legal and structural base as a
                flexible and crypto-friendly jurisdiction.
              </li>
              <li className="about-page__para">
                This diversity is our strength: we are not building for one
                market, but for the entire world of freelancers and clients.
              </li>
            </ul>
            <DecorativeEllipse size={700} top={426} left={-250} />
          </div>

          {/* 4 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              EARLY <em>GROWTH AND COMMUNITY</em>
            </h3>

            <ul className="about-page__list">
              <li>
                In late 2025, even before the presale, WorkFi’s community grew
                rapidly:
              </li>
              <li>
                Thousands of freelancers joined our Telegram and Discord,
                sharing stories and excitement.
              </li>
              <li>Early adopters tested escrow smart contracts in beta.</li>
              <li>
                Developers contributed to open-source parts of our ecosystem.
              </li>
              <li>
                Our $300M presale was not just about raising capital — it was
                about building a global base of believers in a decentralized
                freelance future.
              </li>
            </ul>
          </div>
          {/* 5 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              WHAT WE <em>BELIEVE IN</em>
            </h3>

            <ul className="about-page__list">
              <li>
                WorkFi is more than just technology. It is a movement built on
                values:
              </li>
              <li>Fairness — no hidden fees, no exploitation.</li>
              <li>Transparency — all transactions are on-chain.</li>
              <li>
                Ownership — your reputation belongs to you, not a corporation.
              </li>
              <li>
                Community Governance — key decisions are made by WRK token
                holders.
              </li>
            </ul>
            <DecorativeEllipse size={700} top={999} right={-250} />
          </div>

          {/* 6 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              OUR TEAM <em>TODAY</em>
            </h3>

            <ul className="about-page__list">
              <li>
                WorkFi is led by Founder &amp; CEO Trevor Malcolm Gedeon and
                powered by a strong international team:
              </li>
              <li>
                3 Blockchain Developers — experts in TRON smart contracts,
                escrow automation, and DeFi protocols.
              </li>
              <li>
                4 Frontend Engineers — building intuitive and scalable
                interfaces for freelancers and clients.
              </li>
              <li>
                5 Designers — crafting the brand, product design, and WorkNFT
                identity.
              </li>
              <li>
                10 Marketing Specialists — driving global adoption, community
                building, and partnerships.
              </li>
              <li>
                3 Business Consultants — ensuring sustainable growth, strategy,
                and compliance.
              </li>
              <li>We are global freelancers building for freelancers.</li>
            </ul>
            <DecorativeEllipse size={700} top={1500} left={-250} />
          </div>

          {/* 7 */}
          <div className="about-page__block">
            <h3 className="about-page__heading">
              OUR VISION FOR THE FUTURE <em>TO EXECUTION</em>
            </h3>

            <ul className="about-page__list">
              <li>
                By 2030, WorkFi aims to become the default global infrastructure
                for freelancing, processing billions of dollars in secure,
                transparent, on-chain transactions every year.
              </li>
              <li className="about-page__para">We envision:</li>
              <li>
                A world where freelancers are paid instantly, without middlemen.
              </li>
              <li>
                A world where reputations are stored on-chain, portable across
                platforms.
              </li>
              <li>
                A world where platforms are not controlled by corporations, but
                by the community itself.
              </li>
              <li>
                WorkFi is not just a platform. It is the future of work. And it
                starts here — in Seychelles, with you.
              </li>
            </ul>
            <DecorativeEllipse size={700} top={1800} right={-130} />
          </div>
          {useMobile && (
            <div className="about-page__divider" aria-hidden="true" />
          )}
        </div>
      </section>
      {isMobile ? <MobileFooter /> : <Footer />}
    </>
  );
}
