import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email address");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setIsSubscribed(true);
      setEmail("");

      setTimeout(() => {
        setIsSubscribed(false);
      }, 5000);
    } catch (error) {
      console.error("Subscription failed:", error);
      alert("Subscription failed. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          {/* Company Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <img
                src="/assets/logo.jpeg"
                alt="Logo"
                className="footer-logo-img"
              />
              <h3 className="footer-logo-text">EventBooking</h3>
            </div>
            <p className="footer-description">
              Your ultimate destination for booking movies, shows, events, and
              entertainment in Ahmedabad and beyond. Experience seamless booking
              with the best deals.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">
                📘
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                📷
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                🐦
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                📺
              </a>
            </div>
          </div>
          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/movies">🎬 Movies</Link>
              </li>
              <li>
                <Link to="/plays">🎭 Plays & Theatre</Link>
              </li>
              <li>
                <Link to="/events">🎉 Events</Link>
              </li>
              <li>
                <Link to="/sports">🏟️ Sports</Link>
              </li>
              <li>
                <Link to="/music">🎶 Music Shows</Link>
              </li>
              <li>
                <Link to="/comedy">🤣 Comedy Shows</Link>
              </li>
            </ul>
          </div>
          {/* Support */}
          <div className="footer-section">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li>
                <Link to="/help">❓ Help Center</Link>
              </li>
              <li>
                <Link to="/contact">📞 Contact Us</Link>
              </li>
              <li>
                <Link to="/refund">💰 Refund Policy</Link>
              </li>
              <li>
                <Link to="/terms">📋 Terms & Conditions</Link>
              </li>
              <li>
                <Link to="/privacy">🔒 Privacy Policy</Link>
              </li>
              <li>
                <Link to="/faq">❔ FAQ</Link>
              </li>
            </ul>
          </div>
          {/* Location & Contact */}
          <div className="footer-section">
            <h4 className="footer-title">Get in Touch</h4>
            <div className="contact-info">
              <p>
                📍 <strong>Address:</strong>
                <br />
                Apple Multiplex Entertainment
                <br />
                Maninagar, Ahmedabad, Gujarat 380001
              </p>
              <p>
                📞 <strong>Phone:</strong>
                <br />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </p>
              <p>
                ✉️ <strong>Email:</strong>
                <br />
                <a href="mailto:support@eventbooking.com">
                  support@eventbooking.com
                </a>
              </p>
            </div>

            {/* Newsletter */}
            <div className="newsletter">
              <h5>📬 Stay Updated</h5>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading || isSubscribed}
                />
                <button
                  type="submit"
                  className="newsletter-btn"
                  disabled={isLoading || isSubscribed}
                >
                  {isLoading
                    ? "Subscribing..."
                    : isSubscribed
                    ? "Subscribed!"
                    : "Subscribe"}
                </button>
              </form>
              {isSubscribed && (
                <p className="newsletter-success">Thank you for subscribing!</p>
              )}
            </div>
          </div>
        </div>
        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © 2025 EventBooking. All rights reserved. | Made with ❤️ in
              Ahmedabad
            </p>
            <div className="footer-bottom-links">
              <Link to="/sitemap">🗺️ Sitemap</Link>
              <Link to="/careers">💼 Careers</Link>
              <Link to="/press">📰 Press</Link>
              <Link to="/partners">🤝 Partners</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
