import React from 'react';
import { usemovieContext } from '../context/Moviecontext';
import Moviecard from '../components/Moviecard';
import { motion, AnimatePresence } from 'framer-motion';
import "./Favorite.css";

const Favorites = () => {
  const { favorite = [] } = usemovieContext();

  return (
    <div className="favorites-container">
      <div className="section-header">
        <h2 className="title-text">My Favorite Collection</h2>
        <div className="title-line"></div>
      </div>

      {favorite.length > 0 ? (
        <motion.div 
          layout 
          className="movies-grid"
        >
          <AnimatePresence mode='popLayout'>
            {favorite.map((m) => (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
              >
                <Moviecard movie={m} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div 
          className="empty-state"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="empty-icon">❤️</div>
          <h2>No Favorites Yet</h2>
          <p>Start adding your favorite movies and they will appear here!</p>
          <button className="back-btn" onClick={() => window.location.href = '/'}>
            Browse Movies
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default Favorites;