import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import "./TopShows.css";

const topShows = [
  {
    name: "Tiger 3",
    title: "Action/Thriller",
    image: "/assets/movie1.jpg",
    rating: 4.5,
    location: "Ahmedabad, Gujarat",
    hours: "2h 35m",
    languages: "Hindi, English",
    date: "2025-10-10",
    description:
      "High-octane action thriller featuring Tiger in an intense mission.",
  },
  {
    name: "Saiyaara",
    title: "Drama/Musical/Romantic",
    image: "/assets/movie2.jpg",
    rating: 4.8,
    location: "Ahmedabad, Gujarat",
    hours: "2h 20m",
    languages: "Hindi",
    date: "2025-09-15",
    description: "A heartfelt musical drama chronicling love and aspirations.",
  },
  {
    name: "Son of Sardar 2",
    title: "Comedy, Family, Romantic",
    image: "/assets/t1.jpeg",
    rating: 4.2,
    location: "Ahmedabad, Gujarat",
    hours: "2h 10m",
    languages: "Gujarati, Hindi",
    date: "2025-11-05",
    description:
      "A lighthearted comedy that captures family and romantic bonds.",
  },
  {
    name: "Sector 36",
    title: "Thriller/Drama",
    image: "/assets/t2.jpeg",
    rating: 4.0,
    location: "Ahmedabad, Gujarat",
    hours: "2h 05m",
    languages: "Gujarati, Hindi",
    date: "2025-09-28",
    description: "A gripping thriller exposing dark secrets of Sector 36.",
  },
  {
    name: "Mahavatar Narsimha",
    title: "Action, Animation, Drama",
    image: "/assets/t3.jpeg",
    rating: 4.7,
    location: "Ahmedabad, Gujarat",
    hours: "2h 30m",
    languages: "Gujarati, English",
    date: "2025-11-10",
    description: "Animated saga of the divine warrior Mahavatar Narsimha.",
  },
  {
    name: "Do Patti",
    title: "Thriller/Mystery",
    image: "/assets/t4.jpeg",
    rating: 4.3,
    location: "Ahmedabad, Gujarat",
    hours: "2h",
    languages: "Hindi",
    date: "2025-10-15",
    description:
      "Mystery thriller revolving around unexpected twists and turns.",
  },
  {
    name: "Vanvaas",
    title: "Family Film",
    image: "/assets/t5.jpeg",
    rating: 4.9,
    location: "Ahmedabad, Gujarat",
    hours: "1h 45m",
    languages: "Gujarati",
    date: "2025-12-05",
    description: "Heartwarming family story about bonds and struggles.",
  },
  {
    name: "Azaad",
    title: "Action/Adventure",
    image: "/assets/t6.jpeg",
    rating: 4.6,
    location: "Ahmedabad, Gujarat",
    hours: "2h 10m",
    languages: "Hindi, English",
    date: "2025-10-30",
    description: "An adventurous tale of courage and freedom.",
  },
  {
    name: "SkyForce",
    title: "Action/Thriller",
    image: "/assets/t7.jpeg",
    rating: 4.1,
    location: "Ahmedabad, Gujarat",
    hours: "2h 20m",
    languages: "English",
    date: "2025-11-25",
    description:
      "High-flying action thriller featuring military aviation and adrenaline.",
  },
  {
    name: "Dunki",
    title: "Comedy/Adventure",
    image: "/assets/t8.jpeg",
    rating: 4.4,
    location: "Ahmedabad, Gujarat",
    hours: "2h 15m",
    languages: "Hindi, English",
    date: "2025-12-12",
    description:
      "A fun and adventurous journey filled with laughter and surprises.",
  },
];

const TopShows = () => {
  const scrollRef = useRef();

  useEffect(() => {
    const container = scrollRef.current;
    const cardWidth = 210;
    const interval = setInterval(() => {
      if (!container) return;
      const maxScroll = container.scrollWidth - container.clientWidth;
      if (container.scrollLeft + cardWidth >= maxScroll) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: cardWidth, behavior: "smooth" });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="top-shows-bar">
      <h2>Today's Top Shows</h2>
      <div className="top-shows-scroll" ref={scrollRef}>
        {topShows.map((show, index) => (
          <Link
            key={index}
            to="/book"
            state={{ movie: show }} // Pass the entire show object as state
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className="top-show-card">
              <img src={show.image} alt={show.name} />
              <h4 className="top-show-name">{show.name}</h4>
              <p className="top-show-title">{show.title}</p>
              <p>
                ⭐ {show.rating} | 📍 {show.location}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TopShows;
