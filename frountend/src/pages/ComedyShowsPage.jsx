import React from "react";

const comedyShows = [
  { id: 1, title: "Stand-up Express", image: "/assets/comedy/comedy1.jpg" },
  { id: 2, title: "Comedy Nights", image: "/assets/comedy/comedy2.jpg" },
  { id: 3, title: "Improv Live", image: "/assets/comedy/comedy3.jpg" },
  { id: 4, title: "Sketch Fest", image: "/assets/comedy/comedy4.jpg" },
  { id: 5, title: "Laugh Riot", image: "/assets/comedy/comedy5.jpg" },
];

const ComedyShowsPage = () => (
  <div style={styles.container}>
    <h1 style={styles.heading}>Top 5 Comedy Shows</h1>
    <div style={styles.grid}>
      {comedyShows.map(({ id, title, image }) => (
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

export default ComedyShowsPage;
