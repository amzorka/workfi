import { useMobile } from "../hooks/useMobile";
import DecorativeEllipse from "../components/DecorativeEllipse";
import "../scss/decorative-ellipse.scss";

function Tokenomics() {
  const isMobile = useMobile();
  return (
    <section className="tokenomics">
      <div className="container tokenomics__wrap">
        <h2 className="tokenomics__title">TOKENOMICS</h2>

        <div className="tokenomics__content">
          <div className="tokenomics__left">
            <div className="info-card">
              <strong>Total Supply:</strong>
              <span>1,000,000,000 WRK</span>
            </div>
            <div className="info-card">
              <strong>Presale Target:</strong>
              <span>$300,000,000</span>
            </div>
            <div className="info-card">
              <strong>Presale Price:</strong>
              <span>$0.30</span>
            </div>
          </div>

          <div className="tokenomics__right">
            <h3 className="tokenomics__subtitle">Token Distribution:</h3>

            <div className="bars">
              <div className="bar">
                <span>30% — Presale (300M WRK)</span>
                <div
                  className="bar__line"
                  style={{
                    "--pre": "0px",
                    "--val": isMobile ? "37%" : "228px",
                  }}
                />
              </div>
              <div className="bar">
                <span>20% — Ecosystem & Community Fund</span>
                <div
                  className="bar__line"
                  style={{
                    "--pre": isMobile ? "37%" : "230px",
                    "--val": isMobile ? "74px" : "126px",
                  }}
                />
              </div>
              <div className="bar">
                <span>20% — Staking & Rewards</span>
                <div
                  className="bar__line"
                  style={{
                    "--pre": isMobile ? "57%" : "355px",
                    "--val": isMobile ? "74px" : "126px",
                  }}
                />
              </div>
              <div className="bar">
                <span>15% — Team & Advisors (3-year vesting)</span>
                <div
                  className="bar__line"
                  style={{
                    "--pre": isMobile ? "77%" : "480px",
                    "--val": isMobile ? "45px" : "83px",
                  }}
                />
              </div>
              <div className="bar">
                <span>10% — Liquidity Reserve</span>
                <div
                  className="bar__line"
                  style={{
                    "--pre": isMobile ? "90%" : "560px",
                    "--val": isMobile ? "37px" : "68px",
                  }}
                />
              </div>
              <div className="bar">
                <span>5% — Security & Insurance Fund</span>
                <div
                  className="bar__line"
                  style={{
                    "--pre": isMobile ? "99%" : "629px",
                    "--val": isMobile ? "18px" : "34px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <DecorativeEllipse size={700} top={-85} left={-365} />

      <DecorativeEllipse size={700} bottom={-40} right={-184} />
    </section>
  );
}

export default Tokenomics;
