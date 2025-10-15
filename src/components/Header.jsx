import React from "react";
import { Link } from "react-router-dom";
import "../styles.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo-link">
          <img src="/logo.png" alt="Jarurat Care Logo" className="logo" />
          <span className="logo-text">Jarurat Care</span>
        </Link>
      </div>
    </header>
  );
}
