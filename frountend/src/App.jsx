import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import EventsPage from "./pages/EventsPage";
import BookingPage from "./pages/BookingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PlaysPage from "./pages/PlaysPage";
import { UserProvider } from "./contexts/UserContext";
import SportsPage from "./pages/SportsPage";
import MyBookings from "./pages/MyBookings";
import PaymentPage from "./pages/PaymentPage";
import HelpPage from "./pages/HelpPage";
import ContactPage from "./pages/ContactPage";
import RefundPolicy from "./pages/RefundPolicy";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import FAQ from "./pages/FAQ";
import MoviesPage from "./pages/MoviesPage";
import MusicShowsPage from "./pages/MusicShowsPage";
import ComedyShowsPage from "./pages/ComedyShowsPage";

function App() {
  return (
    <UserProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plays" element={<PlaysPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/sports" element={<SportsPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/mybookings" element={<MyBookings />} />{" "}
          {/* You may want to rename this path to /mybookings for consistency */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/refund" element={<RefundPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/music" element={<MusicShowsPage />} />
          <Route path="/comedy" element={<ComedyShowsPage />} />
        </Routes>
        <Footer />
      </Router>
    </UserProvider>
  );
}

export default App;
