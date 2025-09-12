import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import Home from "./pages/Home";
import About from "./pages/About";
import Committee from "./pages/ExecutiveCommittee";
import SelfHelp from "./pages/SelfHelp";
import Announcements from "./pages/Announcements";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CommunityBanner from "./components/CommunityBanner";
import Guidelines from "./pages/Guidelines";

import './App.css';

export default function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <CommunityBanner />
        <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/self-help" element={<SelfHelp />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/guidelines" element={<Guidelines />} />
          <Route path="/events" element={<Events />} />
        </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
