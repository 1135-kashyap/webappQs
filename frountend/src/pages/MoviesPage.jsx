import React from "react";

const recentMovies = [
  { id: 1, title: "Pathaan", image: "public/assets/pathan.webp" },
  { id: 2, title: "Jawan", image: "public/assets/jawan.webp" },
  {
    id: 3,
    title: "Gangubai Kathiawadi",
    image: "public/assets/gan.webp",
  },
  { id: 4, title: "Brahmastra", image: "public/assets/bhar.webp" },
  { id: 5, title: "Shershaah", image: "public/assets/sher.webp" },
];

const MoviesPage = () => (
  <div style={styles.container}>
    <h1 style={styles.heading}>Top 5 Recently Released Indian Movies</h1>
    <div style={styles.grid}>
      {recentMovies.map(({ id, title, image }) => (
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

export default MoviesPage;
