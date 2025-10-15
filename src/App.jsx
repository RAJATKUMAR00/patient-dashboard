import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Patients from './pages/Patients';
import About from './pages/About';
import Header from './components/Header';
import Footer from "./components/Footer"; // ✅ add this line

export default function App() {
  return (
    <Router>
      <Header />
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/about">About</Link>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      
      <Footer /> {/* ✅ add footer here */}

    </Router>
  );
}

/* -----  */
