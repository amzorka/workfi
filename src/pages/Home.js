import "../scss/Home.scss";
import "../scss/decorative-ellipse.scss";
import Header from "../components/Header.js";
import { useMobile } from "../hooks/useMobile";
import PresaleBox from "../components/PresaleBox.js";
import Footer from "../components/Footer.js";
import Tokenomics from "../components/Tokenomics.js";
import AboutUs from "../components/AboutUs.js";
import Roadmap from "../components/Roadmap.js";
import MobileRoadmap from "../components/MobileRoadmap.js";

import DecorativeEllipse from "../components/DecorativeEllipse";

import icoLock from "../icons/lock.png";
import icoBox from "../icons/box.png";
import icoChart from "../icons/chart.png";
import icoGlobe from "../icons/globe.png";
import icoFuture from "../icons/future.png";
import MobileFooter from "../components/MobileFooter.js";

import { useEffect } from "react";
import { scrollToId } from "../utils/scrollToId.js";

const items = [
  {
    period: "Q4 2025",
    title: "Foundation",
    icon: icoLock,
    points: [
      "Launch of WRK Token Presale ($300M target)",
      "Smart contract audits & DEX liquidity seeding (SunSwap/SUN.io)",
      "Alpha release: escrow contracts with USDT payments",
    ],
  },
  {
    period: "Q1–Q2 2026",
    title: "Expansion",
    icon: icoBox,
    points: [
      "Beta platform launch with milestone-based payments",
      "WorkNFT v1 for on-chain reputation",
      "Referral program and first HR/EdTech partnerships",
    ],
  },
  {
    period: "Q3–Q4 2026",
    title: "Growth",
    icon: icoChart,
    points: [
      "DAO governance v1 for WRK holders",
      "Mobile apps (iOS & Android)",
      "First CEX listings and liquidity mining",
    ],
  },
  {
    period: "2027–2028",
    title: "Global Scale",
    icon: icoGlobe,
    points: [
      "Expansion in US, EU, and China",
      "Insurance & benefits marketplace for freelancers",
      "AI-powered talent matching",
      "Cross-chain payments integration",
    ],
  },
  {
    period: "2029–2030",
    title: "The Future",
    icon: icoFuture,
    points: [
      "Full DAO governance transition",
      "$10B+ annual transaction volume target",
      "Expansion beyond freelancing into the wider gig economy",
    ],
  },
];

function Home() {
  useEffect(() => {
    // если на страницу зашли сразу с хэшем — плавно доскроллим
    const hash = window.location.hash?.slice(1);
    if (hash) {
      // даём разметке смонтироваться
      requestAnimationFrame(() => {
        scrollToId(hash); // offset добавишь при необходимости
      });
    }
  }, []);

  const isMobile = useMobile();
  return (
    <main className="home">
      <Header />
      <section className="hero">
        <div className="container hero__inner">
          <h1 className="hero__title">
            THE FUTURE OF FREELANCE IS DECENTRALIZED
          </h1>
          <p className="hero__lead">
            WorkFi is the first decentralized platform for freelancers and
            businesses, <br />
            offering secure payments, low fees, and blockchain-powered
            reputation.
          </p>
          <div className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => scrollToId("presale")}
            >
              Join Presale
            </button>
            <a
              href="/whitepaper.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary"
            >
              Whitepaper
            </a>
          </div>
        </div>
        <DecorativeEllipse size={700} top={-85} left={-190} />

        <DecorativeEllipse size={700} bottom={-40} right={-184} />
      </section>

      <section className="problems">
        <div className="container problems__wrap">
          <h2 className="problems__title">
            WHAT’S <em>WRONG</em> WITH <br /> TRADITIONAL <em>FREELANCING</em>?
          </h2>

          <div className="problems__heads">
            <h3 className="problems__head">The Problem</h3>
            <h3 className="problems__head">The Solution</h3>
          </div>

          <div className="problems__grid">
            <div className="card card--red">
              <ul className="card__list">
                <li>Platforms charge up to 20% in fees.</li>
                <li>No guaranteed payments for freelancers.</li>
                <li>Centralized control and account bans.</li>
                <li>Slow and costly international payments.</li>
              </ul>
            </div>

            <div className="card card--blue">
              <ul className="card__list">
                <li>
                  Smart Contracts ensure secure escrow and guaranteed payouts.
                </li>
                <li>WRK Token enables instant, borderless payments.</li>
                <li>NFT Portfolios provide verified freelancer reputation.</li>
                <li>DAO governance lets the community set platform rules.</li>
                <li>Low Fees: Only 3–5% compared to 20% on competitors.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="tokenomics">
        <Tokenomics />
      </section>

      {/* ===== Section 4: About ===== */}

      <section id="about">
        <AboutUs />
      </section>

      {/* ===== Roadmap ===== */}

      <section id="roadmap">
        {isMobile ? <MobileRoadmap items={items} /> : <Roadmap />}
      </section>

      <section id="presale">
        <PresaleBox />
      </section>

      {isMobile ? <MobileFooter /> : <Footer />}
    </main>
  );
}

export default Home;
