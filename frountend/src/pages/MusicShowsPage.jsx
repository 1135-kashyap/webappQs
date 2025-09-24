import React from "react";

const recentMusicShows = [
  {
    id: 1,
    title: "Arijit Singh Live",
    image: "public/assets/ar.webp",
  },
  { id: 2, title: "Neha Kakkar Tour", image: "public/assets/ne.webp" },
  {
    id: 3,
    title: "Classical Evening with Zakir Hussain",
    image: "public/assets/za.webp",
  },
  {
    id: 4,
    title: "Sufi Soul Festival",
    image: "public/assets/se.webp",
  },
  {
    id: 5,
    title: "Bollywood Dance Evening",
    image: "public/assets/bo.webp",
  },
];

const MusicShowsPage = () => (
  <div style={styles.container}>
    <h1 style={styles.heading}>Top 5 Recently Released Indian Music Shows</h1>
    <div style={styles.grid}>
      {recentMusicShows.map(({ id, title, image }) => (
        <div key={id} style={styles.card}>
          <img src={image} alt={title} style={styles.image} />
          <p style={styles.title}>{title}</p>
        </div>
      ))}
    </div>
  </div>
);

const styles = {
  container: {
    padding: 20,
    maxWidth: 900,
    margin: "auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#2c3e50",
  },
  heading: {
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "700",
  },
  grid: {
    display: "flex",
    gap: 20,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    width: 160,
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    borderRadius: 10,
    overflow: "hidden",
    textAlign: "center",
    backgroundColor: "#fff",
  },
  image: {
    width: "100%",
    height: 220,
    objectFit: "cover",
  },
  title: {
    padding: "10px 5px",
    fontWeight: "600",
  },
};

export default MusicShowsPage;
