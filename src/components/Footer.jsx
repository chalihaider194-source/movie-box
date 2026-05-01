import React from 'react';
import { motion } from 'framer-motion';
// React Icons se Font Awesome icons import kiye gaye hain
import { FaFacebookF, FaInstagram, FaGithub } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <footer className="movie-footer">
      <motion.div 
        className="footer-content"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div className="footer-section about" variants={fadeInUp}>
          <h2 className="footer-logo">MOVIE<span>MANIA</span></h2>
          <p>
            Aapki pasandida movies aur shows ka global hub. Explore karein cinematic dunya ko ek naye andaz mein.
          </p>
        </motion.div>

        <motion.div className="footer-section links" variants={fadeInUp}>
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/favorites">Favorites</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Top Rated</a></li>
          </ul>
        </motion.div>

        <motion.div className="footer-section social" variants={fadeInUp}>
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <FaFacebookF className="footer-icon" style={{ marginRight: '8px' }} /> Facebook
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <FaInstagram className="footer-icon" style={{ marginRight: '8px' }} /> Instagram
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FaGithub className="footer-icon" style={{ marginRight: '8px' }} /> GitHub
            </a>
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        className="footer-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p>&copy; 2026 Movie Mania | Designed by <span>Ali Haider</span></p>
      </motion.div>
    </footer>
  );
};

export default Footer;