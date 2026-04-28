import React from 'react';
import { motion } from 'framer-motion';
import "./Loader.css";

const Loader = () => {
  return (
    <div className="loader-overlay">
      <motion.div 
        className="loader-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Cinematic Logo Animation */}
        <div className="logo-box">
          <motion.h1 
            className="loader-logo"
            initial={{ letterSpacing: "10px", filter: "blur(10px)", opacity: 0 }}
            animate={{ letterSpacing: "4px", filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            MOVIE<span>MANIA</span>
          </motion.h1>
          
          {/* Moving Light Beam (Shimmer) */}
          <motion.div 
            className="shimmer-line"
            animate={{ left: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Minimal Progress Indicator */}
        <div className="loader-footer">
          <div className="bar-bg">
            <motion.div 
              className="bar-fill"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
            />
          </div>
          <motion.p
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            Preparing your cinema experience...
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default Loader;