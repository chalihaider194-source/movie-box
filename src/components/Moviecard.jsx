import React from 'react';
import { usemovieContext } from '../context/Moviecontext';
import { motion } from 'framer-motion';
import "./Moviecard.css";

const Moviecard = ({ movie }) => {
  const { addTofav, removeFav, isFav } = usemovieContext();
  const favorite = isFav(movie.id);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation(); // Card click se bachane ke liye
    favorite ? removeFav(movie.id) : addTofav(movie);
  };

  return (
    <motion.div 
      className="movie-card-premium"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ scale: 1.05, zIndex: 10 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="poster-wrapper">
        <img 
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} 
          alt={movie.title} 
          className="main-poster"
        />
        
        {/* Modern Overlay */}
        <div className="card-overlay">
          <motion.button 
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            className={`fav-icon-btn ${favorite ? "is-fav" : ""}`} 
            onClick={handleFavorite}
          >
            <svg viewBox="0 0 24 24" fill={favorite ? "currentColor" : "none"} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </motion.button>
          
          <div className="quick-info">
            <span className="rating-badge">★ {movie.vote_average?.toFixed(1)}</span>
          </div>
        </div>
      </div>
      
      <div className="card-details">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="meta-row">
          <span className="year">{movie.release_date?.split('-')[0]}</span>
          <span className="type">Movie</span>
        </div>
      </div>
    </motion.div>
  );
}

export default Moviecard;