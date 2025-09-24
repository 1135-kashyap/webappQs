import React from "react";

const PrivacyPolicy = () => (
  <div style={{ padding: 20, maxWidth: 700, margin: "auto" }}>
    <h1>Privacy Policy</h1>
    <p>
      Your privacy is important to us. This policy explains how we collect, use,
      and protect your information:
    </p>

    <h2>Information We Collect</h2>
    <ul>
      <li>Personal details such as name, email, phone number.</li>
      <li>Payment information for processing transactions.</li>
      <li>Browsing data to improve our services.</li>
    </ul>

    <h2>How We Use Information</h2>
    <p>We use your data to:</p>
    <ul>
      <li>Process bookings and payments.</li>
      <li>Provide customer support.</li>
      <li>Send updates and marketing communications (with your consent).</li>
    </ul>

    <h2>Data Protection</h2>
    <p>
      We employ security measures to safeguard your information and do not share
      it with unauthorized third parties.
    </p>

    <h2>Your Rights</h2>
    <p>
      You may access, update, or delete your information by contacting our
      support.
    </p>

    <h2>Contact</h2>
    <p>
      For privacy concerns, contact{" "}
      <a href="mailto:privacy@eventbooking.com">privacy@eventbooking.com</a>.
    </p>
  </div>
);

export default PrivacyPolicy;
