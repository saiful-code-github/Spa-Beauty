import { Link } from "react-router-dom";

const ButtonComponents = ({
  children,
  to,
  type = "button",
  onClick,
  className = "",
  style,
  text
}) => {
  if (to) {
    return (
      <Link to={to} className={className} style={style}>
          {text}
      {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={className}
      style={style}
    >
        {text}
      {children}
    </button>
  );
};

export default ButtonComponents;
