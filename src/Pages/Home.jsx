import React, { useEffect, useState } from 'react';
import { MoviePopular, MovieSearch } from '../service/api';
import Moviecard from '../components/Moviecard';
import { motion, AnimatePresence } from 'framer-motion';

// Swiper Components aur Styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

import "./Home.css";

const Home = () => {
    const [search, setSearch] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [movies, setMovie] = useState([]);
    const [selectedMovieId, setSelectedMovieId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const movie_loading = async () => {
            try {
                const popularMovies = await MoviePopular();
                setMovie(popularMovies);
            } catch (err) {
                setError("Failed to load trending movies");
            } finally {
                setLoading(false);
            }
        };
        movie_loading();
    }, []);

    const handleMoviePlay = (movieId) => {
        setSelectedMovieId(movieId);
        setIsModalOpen(true);
    };

    async function handleEvent(e) {
        e.preventDefault();
        if (!search.trim() || loading) return;
        setLoading(true);
        try {
            const searchMovies = await MovieSearch(search);
            setMovie(searchMovies);
            setError(null);
        } catch (err) {
            setError("Could not find movies.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <motion.div 
            className="home-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }} // Smooth Reload Effect
        >
            {/* Professional Hero Slider */}
          {/* Professional Hero Slider */}
<section className="hero-slider-section">
    <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect={'fade'}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="hero-swiper"
    >
        {movies.slice(0, 5).map((movie) => (
            <SwiperSlide key={movie.id}>
                <div 
                    className="hero-slide-item"
                    style={{
                        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), #111), url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
                    }}
                >
                    <motion.div 
                        className="hero-content-slider"
                        initial={{ y: 40, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1>{movie.title}</h1>
                        <p>{movie.overview.substring(0, 160)}...</p>
                        
                        <div className="hero-actions">
                            <button className="btn-glow" onClick={() => handleMoviePlay(movie.id)}>
                                Watch Full Movie
                            </button>

                            {/* --- Professional Premium Search Bar --- */}
                            <div className="search-container-premium">
                                <form className="premium-search-form" onSubmit={handleEvent}>
                                    <div className="input-wrapper">
                                        <span className="search-icon">🔍</span>
                                        <input 
                                            type="search" 
                                            placeholder='Search movies professionally...' 
                                            value={search} 
                                            onChange={(e) => setSearch(e.target.value)} 
                                        />
                                    </div>
                                    <button type="submit" className="btn-glow">Search</button>
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </SwiperSlide>
        ))}
    </Swiper>
</section>
            <div className="main-content">
                <div className="section-header">
                    <h2 className="title-text">{search ? `Results for "${search}"` : "Trending Now"}</h2>
                    <div className="title-line"></div>
                </div>

                <motion.div layout className='movies-grid'>
                    <AnimatePresence mode="popLayout">
                        {movies.map((movie) => (
                            <motion.div 
                                key={movie.id}
                                className="movie-main-wrapper"
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                onClick={() => handleMoviePlay(movie.id)}
                            >
                                <div className="hover-overlay">
                                    <div className="play-icon-circle">
                                        <span className="play-arrow">▶</span>
                                    </div>
                                </div>
                                <Moviecard movie={movie} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Movie Player Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div 
                        className="modal-overlay" 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsModalOpen(false)}
                    >
                        <motion.div 
                            className="modal-container" 
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 50, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="video-responsive">
                                <iframe
                                    src={`https://vidsrc.me/embed/movie?tmdb=${selectedMovieId}`}
                                    frameBorder="0"
                                    allowFullScreen
                                    title="Movie Player"
                                ></iframe>
                            </div>
                            <div className="modal-actions">
                                <button className="close-btn" onClick={() => setIsModalOpen(false)}>Close Player</button>
                                <a 
                                    className="download-btn"
                                    href={`https://vidsrc.me/embed/movie?tmdb=${selectedMovieId}`} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                >
                                    ⬇ Download Movie
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default Home;