import React from "react";

const FAQ = () => (
  <div style={{ padding: 20, maxWidth: 800, margin: "auto" }}>
    <h1>Frequently Asked Questions</h1>

    <h2>1. How do I create an account?</h2>
    <p>
      Click on the Signup button on the homepage, fill in your details, and
      submit. You will receive a confirmation email after registration.
    </p>

    <h2>2. How can I reset my password?</h2>
    <p>
      Use the “Forgot Password” link on the login page. Enter your registered
      email, and we will send a password reset link.
    </p>

    <h2>3. What if I don't receive a confirmation email?</h2>
    <p>
      Check your spam or junk mail folder. If you still don’t find it, retry the
      signup process or contact support.
    </p>

    <h2>4. Can I book tickets for multiple events at once?</h2>
    <p>Currently, you can only complete booking one event at a time.</p>

    <h2>5. How do I know if my tickets are booked?</h2>
    <p>
      After payment, you will see a confirmation page and receive an email with
      your ticket details. You can also check your bookings under the “My
      Bookings” section.
    </p>

    <h2>6. What are the refund policies?</h2>
    <p>
      Refund policies vary by event. Refer to our Refund Policy page for
      detailed terms and conditions.
    </p>

    <h2>7. I lost my tickets. What now?</h2>
    <p>
      You can re-download your tickets from the “My Bookings” page using your
      registered email.
    </p>

    <h2>8. How do I contact support?</h2>
    <p>
      For support, call <strong>+91 1800 123 4567</strong> or email{" "}
      <a href="mailto:support@eventbooking.com">support@eventbooking.com</a>.
    </p>
  </div>
);

export default FAQ;
