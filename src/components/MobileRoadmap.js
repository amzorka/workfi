import PropTypes from "prop-types";
import arrowV from "../icons/vertArrow.png"; // 23×191, уже "перевёрнутая"
import "../scss/MobileRoadmap.scss";

export default function MobileRoadmap({ items, title = "ROADMAP" }) {
  return (
    <section className="mrdm">
      <div className="mrdm__container">
        <h2 className="mrdm__title">{title}</h2>

        <div className="mrdm__timeline">
          {items.map((it, i) => (
            <div className="mrdm__block" key={i}>
              {/* левая колонка: круг */}
              <div className="mrdm__circle">
                {it.icon && <img src={it.icon} alt="" aria-hidden="true" />}
              </div>

              {/* правая колонка: тексты */}
              <div className="mrdm__body">
                <div className="mrdm__period">{it.period}</div>
                <div className="mrdm__stage">{it.title}</div>
                <ul className="mrdm__list">
                  {it.points?.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>

              {/* стрелка между блоками (не у последнего) */}
              {i < items.length - 1 && (
                <>
                  <div className="mrdm__arrow" />
                  <div className="mrdm__spacer" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

MobileRoadmap.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      period: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      points: PropTypes.arrayOf(PropTypes.string),
      icon: PropTypes.string, // путь к иконке круга
    })
  ).isRequired,
  title: PropTypes.string,
};
