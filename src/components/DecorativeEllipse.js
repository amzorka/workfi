import ellipse from "../images/Ellipse.svg";

export default function DecorativeEllipse({
  size = 352, // px
  top,
  right,
  bottom,
  left, // позиционирование
  className = "",
  style = {},
}) {
  const pos = { top, right, bottom, left };
  return (
    <img
      src={ellipse}
      alt=""
      aria-hidden="true"
      className={`deco-ell ${className}`}
      style={{ width: size, height: size, ...pos, ...style }}
    />
  );
}
