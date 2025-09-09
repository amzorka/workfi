import icoLock from "../icons/lock.png";
import icoBox from "../icons/box.png";
import icoChart from "../icons/chart.png";
import icoGlobe from "../icons/globe.png";
import icoFuture from "../icons/future.png";
import arrowSvg from "../icons/arrow.png";
import arrowV from "../icons/vertArrow.png";
import { useMobile } from "../hooks/useMobile";

import DecorativeEllipse from "../components/DecorativeEllipse";
import "../scss/decorative-ellipse.scss";

function Roadmap() {
  const isMobile = useMobile();
  return (
    <section className="roadmap">
      <div className="container">
        <h2 className="roadmap__title">ROADMAP</h2>

        <div className="roadmap__timeline">
          {/* 1 */}
          <div className="roadmap__item">
            <div className="roadmap__period">Q4 2025</div>
            <div className="roadmap__circle">
              <img src={icoLock} alt="" />
            </div>
            <h3 className="roadmap__stage">Foundation</h3>
            <ul className="roadmap__list">
              <li>Launch of WRK Token Presale ($300M target)</li>
              <li>
                Smart contract audits & DEX liquidity seeding (SunSwap/SUN.io)
              </li>
              <li>Alpha release: escrow contracts with USDT payments</li>
            </ul>
          </div>

          {isMobile ? (
            <img className="roadmap__arrow" src={arrowV} alt="" />
          ) : (
            <img className="roadmap__arrow" src={arrowSvg} alt="" />
          )}

          {/* 2 */}
          <div className="roadmap__item">
            <div className="roadmap__period">Q1–Q2 2026</div>
            <div className="roadmap__circle">
              <img src={icoBox} alt="" />
            </div>
            <h3 className="roadmap__stage">Expansion</h3>
            <ul className="roadmap__list">
              <li>
                Beta platform launch with <br /> milestone-based <br /> payments
              </li>
              <li>WorkNFT v1 for on-chain reputation</li>
              <li>Referral program & first HR/EdTech partnerships</li>
            </ul>
          </div>

          {isMobile ? (
            <img className="roadmap__arrow" src={arrowV} alt="" />
          ) : (
            <img className="roadmap__arrow" src={arrowSvg} alt="" />
          )}

          {/* 3 */}
          <div className="roadmap__item">
            <div className="roadmap__period">Q3–Q4 2026</div>
            <div className="roadmap__circle">
              <img src={icoChart} alt="" />
            </div>
            <h3 className="roadmap__stage">Growth</h3>
            <ul className="roadmap__list">
              <li>DAO governance v1 for WRK holders</li>
              <li>Mobile apps (iOS & Android)</li>
              <li>
                First CEX listings and <br /> liquidity mining
              </li>
            </ul>
          </div>

          {isMobile ? (
            <img className="roadmap__arrow" src={arrowV} alt="" />
          ) : (
            <img className="roadmap__arrow" src={arrowSvg} alt="" />
          )}

          {/* 4 */}
          <div className="roadmap__item">
            <div className="roadmap__period">2027–2028</div>
            <div className="roadmap__circle">
              <img src={icoGlobe} alt="" />
            </div>
            <h3 className="roadmap__stage">Global Scale</h3>
            <ul className="roadmap__list">
              <li>Expansion in US, EU, and China</li>
              <li>
                Insurance & benefits marketplace for <br /> freelancers
              </li>
              <li>
                AI-powered talent <br /> matching
              </li>
              <li>Cross-chain payments integration</li>
            </ul>
          </div>

          {isMobile ? (
            <img className="roadmap__arrow" src={arrowV} alt="" />
          ) : (
            <img className="roadmap__arrow" src={arrowSvg} alt="" />
          )}

          {/* 5 */}
          <div className="roadmap__item">
            <div className="roadmap__period">2029–2030</div>
            <div className="roadmap__circle">
              <img src={icoFuture} alt="" />
            </div>
            <h3 className="roadmap__stage">The Future</h3>
            <ul className="roadmap__list">
              <li>Full DAO governance transition</li>
              <li>$10B+ annual transaction volume target</li>
              <li>Expansion beyond freelancing into the wider gig economy</li>
            </ul>
          </div>
        </div>
      </div>

      <DecorativeEllipse size={600} top={-83} left={-235} />

      <DecorativeEllipse size={700} bottom={-40} right={-184} />
    </section>
  );
}

export default Roadmap;
