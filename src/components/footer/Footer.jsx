import React from 'react';
import { Link } from 'react-router-dom';
import "./footer.css";
import { FaSquareInstagram } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-left">
          <Link to="/" className="footer-logo">
            <span>CodeWithSanowar</span>
          </Link>

          <p className="footer-text">
            © {new Date().getFullYear()} CodeWithSanowar.com —
            <a href="https://www.instagram.com/codewithsanowar/" target="_blank" rel="noopener noreferrer">
              @codewithSanowar
            </a>
          </p>
        </div>

        <div className="footer-icons">
          <a><i className="icon fb"><FaSquareInstagram/></i></a>
          <a><i className="icon twitter"></i></a>
          <a><i className="icon insta"></i></a>
          <a><i className="icon linkedin"></i></a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;