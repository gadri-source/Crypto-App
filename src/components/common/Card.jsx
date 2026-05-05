function Card({ children, className = "", hover = false }) {
  return (
    <div
      className={`bg-white rounded-lg shadow-sm p-6 ${
        hover ? "hover:shadow-md transition-shadow" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
