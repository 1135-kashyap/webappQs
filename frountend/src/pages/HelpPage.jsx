import React from "react";

const HelpPage = () => (
  <div style={{ padding: 20, maxWidth: 800, margin: "auto" }}>
    <h1>Help Center</h1>
    <p>
      Welcome to the EventBooking Help Center. Here you will find answers to the
      most common questions about our booking system, payment procedures, ticket
      cancellations, and more. If you need further assistance, please contact
      our support team using the emergency number provided below.
    </p>

    <h2>Common Topics</h2>
    <ul>
      <li>
        <strong>How to book tickets?</strong> Browse events, select seats, and
        complete the payment process to reserve your tickets.
      </li>
      <li>
        <strong>Payment methods supported?</strong> We accept all major
        credit/debit cards, net banking, and popular wallets.
      </li>
      <li>
        <strong>Can I cancel my booking?</strong> Yes, cancellations are allowed
        per event’s refund policy. See Refund Policy for details.
      </li>
      <li>
        <strong>How will I receive tickets?</strong> Tickets will be emailed to
        you and can also be accessed in <em>My Bookings</em> section.
      </li>
      <li>
        <strong>What if I face issues during payment?</strong> Try refreshing
        the payment page or use a different payment method. Contact support if
        problems persist.
      </li>
    </ul>

    <h2>Emergency Contact</h2>
    <p>
      For urgent assistance, call our 24/7 helpline:
      <br />
      <strong>+91 1800 123 4567</strong>
      <br />
      Or email us at{" "}
      <a href="mailto:support@eventbooking.com">support@eventbooking.com</a>.
    </p>

    <h2>Troubleshooting Tips</h2>
    <p>
      If you experience trouble accessing your account or booking tickets, try
      the following:
    </p>
    <ul>
      <li>Clear your browser cache and cookies.</li>
      <li>Ensure your internet connection is stable.</li>
      <li>Use the latest version of your browser.</li>
      <li>Disable browser extensions that may block scripts.</li>
    </ul>

    <p>
      If you are still facing issues, please get in touch with our support team.
    </p>
  </div>
);

export default HelpPage;
