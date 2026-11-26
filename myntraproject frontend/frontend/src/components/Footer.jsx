import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="myntra-footer mt-5">
      <div className="container py-5">
        <div className="row g-4">

          {/* Brand Section */}
          <div className="col-md-4 text-center text-md-start">
            <h5 className="footer-title">MYNTRA</h5>
            <p>
              Your one-stop destination for fashion,
              beauty, and lifestyle.
            </p>
          </div>

          {/* Category Links */}
          <div className="col-md-4 text-center text-md-start">
            <h6 className="footer-heading">SHOP BY CATEGORY</h6>
            <nav aria-label="Footer navigation">
              <ul className="footer-links list-unstyled">
                <li><Link to="/men">Men</Link></li>
                <li><Link to="/women">Women</Link></li>
                <li><Link to="/kids">Kids</Link></li>
                <li><Link to="/beauty">Beauty</Link></li>
                <li><Link to="/home-living">Home & Living</Link></li>
              </ul>
            </nav>
          </div>

          {/* About Section */}
          <div className="col-md-4 text-center text-md-start">
            <h6 className="footer-heading">ABOUT OUR STORE</h6>
            <p>Fashion for everyone, everywhere.</p>
            <p>Secure shopping | Quality products</p>
          </div>

        </div>

        <hr />

        {/* Copyright */}
        <div className="text-center">
          <small>
            © 2026 Myntra Clone. Created for learning.
          </small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
