import React from "react";
import { Link } from "react-router-dom";
import "./SuggestionCard.css";

const SuggestionCard = ({
  image,
  title,
  name,
  rating,
  location,
  hours,
  languages,
  date,
  description,
}) => {
  return (
    <Link
      to="/book"
      state={{
        movie: {
          image,
          title,
          name,
          rating,
          location,
          hours,
          languages,
          date,
          description,
        },
      }}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="suggestion-card">
        <img src={image} alt={title} className="suggestion-img" />
        <div className="suggestion-name">{name}</div>
        <div className="suggestion-title">{title}</div>
        <div className="suggestion-info">
          <p>
            ⭐ {rating} | 📍 {location} | ⏰ {hours}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default SuggestionCard;
