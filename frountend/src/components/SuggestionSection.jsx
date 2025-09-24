import React, { useRef } from "react";
import SuggestionCard from "./SuggestionCard";
import "./SuggestionSection.css";

const SuggestionSection = ({ title, items }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="suggestion-section">
      <div className="section-header">
        <h2>{title}</h2>
        <div className="scroll-buttons">
          <button onClick={() => scroll("left")}>&#8592;</button>
          <button onClick={() => scroll("right")}>&#8594;</button>
        </div>
      </div>

      <div className="card-scroll-wrapper">
        <div className="card-scroll-container" ref={scrollRef}>
          {items.map((item, index) => (
            <SuggestionCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuggestionSection;
