import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";
import "./BookingPage.css";

const allRows = Array.from({ length: 10 }, (_, i) =>
  String.fromCharCode(65 + i)
);
const seatsPerRow = 14;

const BookingPage = () => {
  const location = useLocation();
  const movie = location.state?.movie;
  const navigate = useNavigate();
  const { user } = useUser();

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  if (!movie) return <p>No event selected.</p>;
  if (!user) return <p>Please log in first to book tickets.</p>;

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    const pricePerTicket = Math.floor(Math.random() * 51) + 150;
    const totalPrice = pricePerTicket * selectedSeats.length;

    const newBooking = {
      movie,
      seats: selectedSeats,
      userName: user.name,
      pricePerTicket,
      totalPrice,
      bookingDate: new Date().toISOString(),
      paid: false,
    };

    localStorage.setItem("myLatestBooking", JSON.stringify(newBooking));

    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 3000);
  };

  return (
    <div className="booking-page">
      <h1>Book Tickets: {movie.name}</h1>
      <div className="movie-details">
        <div className="movie-poster-container">
          <img src={movie.image} alt={movie.name} className="movie-poster" />
        </div>
        <div className="movie-description">
          <p>
            <strong>Date:</strong> {movie.date}
          </p>
          <p>
            <strong>Location:</strong> {movie.location}
          </p>
          <p className="description">
            <strong>Description:</strong> {movie.description}
          </p>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <p>
          <strong>Select Seats:</strong>
        </p>
        <div className="seats-grid">
          {allRows.map((row) => (
            <div key={row} className="seat-row">
              <div className="seat-row-label">{row}</div>
              {[...Array(seatsPerRow)].map((_, i) => {
                const seat = `${row}${i + 1}`;
                const selected = selectedSeats.includes(seat);
                return (
                  <button
                    key={seat}
                    type="button"
                    className={`seat-button ${selected ? "selected" : ""}`}
                    onClick={() => toggleSeat(seat)}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <button type="submit" className="btn-book-tickets">
          Book Tickets
        </button>
      </form>

      {showPopup && (
        <div
          className="booking-popup"
          onClick={() => navigate("/payment")}
          title="Go to Payment"
        >
          Tickets booked! Click here to pay.
        </div>
      )}
    </div>
  );
};

export default BookingPage;
