import React from "react";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";

const MyBookings = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  if (!user) return <p>Please log in to see your bookings.</p>;

  const savedBooking = localStorage.getItem("myLatestBooking");
  const booking = savedBooking ? JSON.parse(savedBooking) : null;

  if (!booking || booking.userName !== user.name) {
    return <p>You have no bookings yet.</p>;
  }

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 16 }}>
      <h1>My Booking</h1>
      <div
        style={{
          display: "flex",
          gap: 20,
          border: "1px solid #ccc",
          borderRadius: 12,
          padding: 20,
        }}
      >
        <img
          src={booking.movie.image}
          alt={booking.movie.name}
          style={{ width: 220, borderRadius: 8 }}
        />
        <div>
          <h2>{booking.movie.name}</h2>
          <p>
            <strong>Seats:</strong> {booking.seats.join(", ")}
          </p>
          <p>
            <strong>Total Price:</strong> ₹{booking.totalPrice}
          </p>
          <p>
            <strong>Date:</strong> {booking.movie.date}
          </p>
          <p>
            <strong>Location:</strong> {booking.movie.location}
          </p>
          <button
            style={{ padding: "10px 16px", marginTop: 12, cursor: "pointer" }}
            onClick={() => navigate("/payment")}
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
