import React from "react";
import SuggestionCard from "../components/SuggestionCard";

const movies = [
  {
    image: "public/assets/e1.jpg",
    title: "Action, Adventure",
    name: "Avengers: Endgame",
    rating: "4.8/5",
    location: "IMAX Cinema",
    hours: "3h 2m",
    languages: "English, Hindi",
    date: "2025-10-01",
    description: "The Avengers assemble for a last stand against Thanos...",
  },
  {
    image: "public/assets/e2.jpg",
    title: "Drama, Romance",
    name: "The Notebook",
    rating: "4.5/5",
    location: "Downtown Cinema",
    hours: "2h 15m",
    languages: "English",
    date: "2025-09-20",
    description:
      "A romantic drama chronicling the lasting love of a young couple...",
  },
  {
    image: "public/assets/e3.jpg",
    title: "Sci-Fi, Thriller",
    name: "Inception",
    rating: "4.7/5",
    location: "Cineplex 21",
    hours: "2h 28m",
    languages: "English",
    date: "2025-11-05",
    description:
      "A skilled thief leads his team into people's dreams to steal secrets.",
  },
  {
    image: "public/assets/e4.jpg",
    title: "Animation, Family",
    name: "Frozen II",
    rating: "4.3/5",
    location: "Family Theater",
    hours: "1h 43m",
    languages: "English, Spanish",
    date: "2025-12-15",
    description:
      "Elsa and Anna venture beyond their kingdom to discover the truth.",
  },
  {
    image: "public/assets/e6.jpg",
    title: "Animation, Adventure",
    name: "Coco",
    rating: "4.6/5",
    location: "Cineplex 21",
    hours: "1h 45m",
    languages: "English, Spanish",
    date: "2025-10-25",
    description:
      "A young boy embarks on a journey through the Land of the Dead to find his family.",
  },
  {
    image: "public/assets/e7.jpg",
    title: "Crime, Drama",
    name: "Joker",
    rating: "4.4/5",
    location: "Cinema City",
    hours: "2h 2m",
    languages: "English",
    date: "2025-11-20",
    description:
      "A troubled comedian descends into madness in Gotham’s underworld.",
  },
  {
    image: "public/assets/e8.jpg",
    title: "Romance, Musical",
    name: "La La Land",
    rating: "4.5/5",
    location: "Sunset Theater",
    hours: "2h 8m",
    languages: "English",
    date: "2025-09-30",
    description:
      "A jazz musician and aspiring actress fall in love while pursuing their dreams.",
  },
];

const EventsPage = () => {
  return (
    <div>
      <h2>Available Movies</h2>
      <div
        className="suggestions-list"
        style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
      >
        {movies.map((movie, idx) => (
          <SuggestionCard key={idx} {...movie} />
        ))}
      </div>
    </div>
  );
};

export default EventsPage;
