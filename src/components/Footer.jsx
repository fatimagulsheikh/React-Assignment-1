import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="custom-footer">
      <div className="footer-container">
        {/* Left side: logo + short description */}
        <div className="footer-left">
          <h3>🚀 MyCourses</h3>
          <p>Learn, Grow & Build Your Career Online</p>
        </div>

        {/* Center: links
        <div className="footer-center">
          <h5>Quick Links</h5>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Courses</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div> */}

        {/* Right side: social media */}
        <div className="footer-right">
          <h5>Follow Us</h5>
          <div className="social-icons">
            <a href="#" target="_blank">🌐</a>
            <a href="#" target="_blank">🐦</a>
            <a href="#" target="_blank">📘</a>
            <a href="#" target="_blank">📸</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 MyCourses. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;