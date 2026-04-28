import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="movie-footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h2 className="footer-logo">MOVIE<span>MANIA</span></h2>
          <p>
            Aapki pasandida movies aur shows ka global hub. Explore karein cinematic dunya ko ek naye andaz mein.
          </p>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Top Rated</a></li>
            <li><a href="#">My List</a></li>
          </ul>
        </div>

        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-github"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Movie Mania | Designed by <span>Ali Haider</span></p>
      </div>
    </footer>
  );
};

export default Footer;