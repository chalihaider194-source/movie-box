import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Professional Reveal: Circle expand effect
  const menuVariants = {
    closed: { 
      opacity: 0,
      clipPath: "circle(0% at 90% 5%)",
      transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
    },
    opened: { 
      opacity: 1,
      clipPath: "circle(150% at 90% 5%)",
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
        delayChildren: 0.2 
      } 
    }
  };

  const linkVariants = {
    closed: { opacity: 0, y: 30, rotateX: 30 },
    opened: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.6 } }
  };

  return (
    <nav className={`nav-container ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="logo">
        <Link to="/">MOVIE<span>MANIA</span></Link>
      </div>

      {/* Desktop Navigation */}
      <div className="desktop-menu">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/favorites" className="nav-link">Favorites</Link>
        <button className="search-icon-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>
      </div>

      {/* Advanced Minimal Hamburger */}
      <div className={`menu-toggle ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
        <span className="line-1"></span>
        <span className="line-2"></span>
      </div>

      {/* Premium Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            variants={menuVariants}
            initial="closed"
            animate="opened"
            exit="closed"
            className="mobile-overlay"
          >
            <div className="vignette-effect"></div>
            
            <div className="mobile-links-container">
              <motion.div variants={linkVariants} className="m-link">
                <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
              </motion.div>
              
              <motion.div variants={linkVariants} className="m-link">
                <Link to="/favorites" onClick={() => setIsOpen(false)}>Favorites</Link>
              </motion.div>

              <motion.div variants={linkVariants} className="m-action">
                <button className="explore-btn">START EXPLORING</button>
              </motion.div>
            </div>
            
            <div className="mobile-social-copy">
              <p>© 2026 MOVIE MANIA</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;