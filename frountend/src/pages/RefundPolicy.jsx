import React from "react";

const RefundPolicy = () => (
  <div style={{ padding: 20, maxWidth: 700, margin: "auto" }}>
    <h1>Refund Policy</h1>
    <p>
      At EventBooking, we value our customers and strive to provide clear
      policies for refunds:
    </p>

    <h2>Cancellation by Customer</h2>
    <ul>
      <li>
        Cancellations made at least 48 hours before event start receive a full
        refund minus a 10% processing fee.
      </li>
      <li>Cancellations within 48 hours are non-refundable.</li>
    </ul>

    <h2>Event Cancellation or Postponement</h2>
    <ul>
      <li>
        If an event is cancelled by organizers, full refunds will be issued.
      </li>
      <li>
        If postponed, tickets remain valid for the new date or can be refunded
        on request.
      </li>
    </ul>

    <h2>Refund Process</h2>
    <p>
      Refunds will be processed within 7-10 business days via the original
      payment method.
    </p>

    <h2>Contact</h2>
    <p>
      For refund requests or questions, email{" "}
      <a href="mailto:refunds@eventbooking.com">refunds@eventbooking.com</a> or
      call +91 1800 123 4567.
    </p>
  </div>
);

export default RefundPolicy;
