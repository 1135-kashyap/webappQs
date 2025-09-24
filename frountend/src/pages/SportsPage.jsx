import React from "react";
import SuggestionCard from "../components/SuggestionCard";

const sportsEvents = [
  {
    image: "public/assets/s1.jpg",
    title: "Cricket",
    name: "IPL 2025 - Match 12",
    rating: "4.9/5",
    location: "Eden Gardens",
    hours: "7h",
    languages: "English, Hindi",
    date: "2025-10-10",
    description: "Exciting Indian Premier League match between top teams.",
  },
  {
    image: "public/assets/s2.jpg",
    title: "Football",
    name: "Premier League: Manchester vs Chelsea",
    rating: "4.8/5",
    location: "Old Trafford",
    hours: "2h 30m",
    languages: "English",
    date: "2025-11-20",
    description: "A thrilling football clash in the Premier League.",
  },
  {
    image: "public/assets/s3.jpg",
    title: "Basketball",
    name: "NBA Playoffs 2025",
    rating: "4.7/5",
    location: "Madison Square Garden",
    hours: "3h",
    languages: "English",
    date: "2025-12-15",
    description: "Top NBA teams compete for the championship title.",
  },
  {
    image: "public/assets/s4.jpg",
    title: "Tennis",
    name: "US Open 2025 - Quarter Finals",
    rating: "4.6/5",
    location: "Flushing Meadows",
    hours: "5h",
    languages: "English",
    date: "2025-09-30",
    description: "Quarter finals of the prestigious US Open tennis tournament.",
  },
  {
    image: "public/assets/s5.jpg",
    title: "Auto Racing",
    name: "Formula 1 Grand Prix 2025",
    rating: "4.5/5",
    location: "Silverstone Circuit",
    hours: "3h",
    languages: "English",
    date: "2025-10-25",
    description: "Fast-paced Formula 1 Grand Prix race at Silverstone.",
  },
  {
    image: "public/assets/s6.jpg",
    name: "Olympics 2025 - Track & Field",
    rating: "4.9/5",
    location: "Tokyo Stadium",
    hours: "8h",
    languages: "English",
    date: "2025-08-15",
    description: "Athletics track and field events in the Summer Olympics.",
  },
  {
    image: "public/assets/s7.jpg",
    title: "Football",
    name: "FIFA World Cup 2025 - Final",
    rating: "5.0/5",
    location: "Lusail Stadium",
    hours: "2h 30m",
    languages: "English",
    date: "2025-12-18",
    description:
      "The final match of the FIFA World Cup — the biggest football event.",
  },
  {
    image: "public/assets/s8.jpg",
    title: "Surfing",
    name: "World Surfing Championship 2025",
    rating: "4.4/5",
    location: "Huntington Beach",
    hours: "6h",
    languages: "English",
    date: "2025-09-10",
    description: "Intense competition where the world’s best surfers compete.",
  },
  {
    image: "public/assets/s9.jpg",
    title: "Running",
    name: "New York City Marathon 2025",
    rating: "4.7/5",
    location: "New York City",
    hours: "5h",
    languages: "English",
    date: "2025-11-02",
    description: "The world-famous marathon through the streets of NYC.",
  },
  {
    image: "public/assets/s10.jpg",
    title: "Boxing",
    name: "Heavyweight Boxing Championship 2025",
    rating: "4.3/5",
    location: "Madison Square Garden",
    hours: "3h",
    languages: "English",
    date: "2025-10-20",
    description: "The championship fight for boxing’s heavyweight title.",
  },
];

const SportsPage = () => {
  return (
    <div>
      <h2>Upcoming Sports Events</h2>
      <div
        className="suggestions-list"
        style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
      >
        {sportsEvents.map((event, idx) => (
          <SuggestionCard key={idx} {...event} />
        ))}
      </div>
    </div>
  );
};

export default SportsPage;
