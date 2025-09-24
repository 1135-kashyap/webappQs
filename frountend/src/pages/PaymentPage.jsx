import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../contexts/UserContext";

const PaymentPage = () => {
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [cvv, setCvv] = useState("");
  const [expiry, setExpiry] = useState("");
  const [paid, setPaid] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  const savedBooking = localStorage.getItem("myLatestBooking");
  const booking = savedBooking ? JSON.parse(savedBooking) : null;

  if (!user) return <p>Please log in first.</p>;
  if (!booking || booking.userName !== user.name)
    return <p>No booking found to pay for.</p>;

  const handlePay = (e) => {
    e.preventDefault();

    if (!cardNumber || !cardName || !cvv || !expiry) {
      alert("Please fill all card details.");
      return;
    }

    // Simulate payment success
    setTimeout(() => {
      alert("Payment successful!");
      setPaid(true);
      // Optionally update booking status
      const updatedBooking = { ...booking, paid: true };
      localStorage.setItem("myLatestBooking", JSON.stringify(updatedBooking));
    }, 1000);
  };

  return (
    <div style={{ maxWidth: 500, margin: "auto", padding: 20 }}>
      <h1>Payment for {booking.movie.name}</h1>
      <p>
        <strong>Total:</strong> ₹{booking.totalPrice}
      </p>

      {paid ? (
        <>
          <p style={{ color: "green" }}>Payment Successful!</p>
          <button onClick={() => navigate("/mybookings")}>
            Back to My Bookings
          </button>
        </>
      ) : (
        <form
          onSubmit={handlePay}
          style={{ display: "flex", flexDirection: "column", gap: 12 }}
        >
          <input
            type="text"
            placeholder="Card Number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            maxLength={16}
            required
          />
          <input
            type="text"
            placeholder="Cardholder Name"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Expiry MM/YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            maxLength={5}
            required
          />
          <input
            type="password"
            placeholder="CVV"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            maxLength={4}
            required
          />
          <button type="submit" style={{ padding: "10px", cursor: "pointer" }}>
            Pay ₹{booking.totalPrice}
          </button>
        </form>
      )}
    </div>
  );
};

export default PaymentPage;
