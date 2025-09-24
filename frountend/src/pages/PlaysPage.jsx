import React from "react";
import SuggestionCard from "../components/SuggestionCard";

const plays = [
  {
    image: "public/assets/plays1.jpg",
    title: "Drama, Tragedy",
    name: "Hamlet",
    rating: "4.7/5",
    location: "Grand Theatre",
    hours: "3h 30m",
    languages: "English",
    date: "2025-10-15",
    description:
      "A Shakespearean tragedy about Prince Hamlet’s quest for revenge.",
  },
  {
    image: "public/assets/plays2.jpg",
    title: "Drama, Classic",
    name: "King Lear",
    rating: "4.5/5",
    location: "Royal Playhouse",
    hours: "3h 0m",
    languages: "English",
    date: "2025-11-05",
    description: "A powerful story of family, betrayal, and madness.",
  },
  {
    image: "public/assets/plays3.jpg",
    title: "Drama",
    name: "Death of a Salesman",
    rating: "4.6/5",
    location: "City Theater",
    hours: "2h 45m",
    languages: "English",
    date: "2025-09-25",
    description: "A tragic tale of the American Dream and its disillusions.",
  },
  {
    image: "public/assets/plays4.jpg",
    title: "Comedy",
    name: "The Importance of Being Earnest",
    rating: "4.4/5",
    location: "Comedy Club",
    hours: "2h 0m",
    languages: "English",
    date: "2025-12-10",
    description: "A hilarious play about mistaken identity and social satire.",
  },
  {
    image: "public/assets/plays5.jpg",
    title: "Drama",
    name: "A Streetcar Named Desire",
    rating: "4.3/5",
    location: "Downtown Theatre",
    hours: "2h 40m",
    languages: "English",
    date: "2025-10-30",
    description: "A gripping drama about love, loss, and mental decline.",
  },
  {
    image: "public/assets/plays6.jpg",
    title: "Drama, Tragedy",
    name: "Macbeth",
    rating: "4.5/5",
    location: "National Theater",
    hours: "2h 30m",
    languages: "English",
    date: "2025-11-20",
    description:
      "A dark tragedy about ambition and fate in Scotland’s royal court.",
  },
  {
    image: "public/assets/plays7.jpg",
    title: "Musical, Drama",
    name: "Les Misérables",
    rating: "4.8/5",
    location: "Opera House",
    hours: "3h 10m",
    languages: "English",
    date: "2025-12-05",
    description:
      "A musical about revolution, love and sacrifice in 19th-century France.",
  },
  {
    image: "public/assets/plays8.jpg",
    title: "Drama",
    name: "Our Town",
    rating: "4.4/5",
    location: "Community Theater",
    hours: "2h 15m",
    languages: "English",
    date: "2025-09-30",
    description: "A tender look at everyday life in a small American town.",
  },
  {
    image: "public/assets/plays10.jpg",
    title: "Drama, Historical",
    name: "The Crucible",
    rating: "4.6/5",
    location: "City Playhouse",
    hours: "2h 45m",
    languages: "English",
    date: "2025-10-25",
    description: "A dramatic tale set during the Salem witch trials.",
  },
  {
    image: "public/assets/playes101.jpg",
    title: "Drama, Absurdist",
    name: "Waiting for Godot",
    rating: "4.3/5",
    location: "Downtown Theater",
    hours: "2h 0m",
    languages: "English",
    date: "2025-11-15",
    description: "A play about two characters waiting for someone named Godot.",
  },
];

const PlaysPage = () => {
  return (
    <div>
      <h2>Upcoming Plays</h2>
      <div
        className="suggestions-list"
        style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
      >
        {plays.map((play, idx) => (
          <SuggestionCard key={idx} {...play} />
        ))}
      </div>
    </div>
  );
};

export default PlaysPage;
