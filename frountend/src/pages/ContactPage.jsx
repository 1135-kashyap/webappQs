import React from "react";

const ContactPage = () => (
  <div style={{ padding: 20, maxWidth: 700, margin: "auto" }}>
    <h1>Contact Us</h1>

    <p>
      We are here to help you with any questions or concerns about your bookings
      or our services.
    </p>

    <h2>Customer Support</h2>
    <p>
      <strong>Phone:</strong> +91 98765 43210
    </p>
    <p>
      <strong>Email:</strong>{" "}
      <a href="mailto:support@eventbooking.com">support@eventbooking.com</a>
    </p>

    <h2>Office Address</h2>
    <p>
      Apple Multiplex Entertainment
      <br />
      Maninagar, Ahmedabad,
      <br />
      Gujarat 380001, India
    </p>

    <h2>Business Hours</h2>
    <p>
      Monday - Friday: 9 AM - 6 PM
      <br />
      Saturday: 10 AM - 4 PM
      <br />
      Sunday: Closed
    </p>

    <h2>Feedback and Suggestions</h2>
    <p>
      Please send your feedback or suggestions to{" "}
      <a href="mailto:feedback@eventbooking.com">feedback@eventbooking.com</a>.
    </p>
  </div>
);

export default ContactPage;
