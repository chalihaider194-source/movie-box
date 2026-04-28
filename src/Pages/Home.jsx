import React, { useEffect, useState } from 'react';
import { MoviePopular, MovieSearch } from '../service/api';
import Moviecard from '../components/Moviecard';
import { motion, AnimatePresence } from 'framer-motion';
import "./Home.css";

const Home = () => {
    const [search, setSearch] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [movies, setMovie] = useState([]);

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

    async function handleEvent(e) {
        e.preventDefault();
        if (!search.trim() || loading) return;
        setLoading(true);
        try {
            const searchMovies = await MovieSearch(search);
            setMovie(searchMovies);
            setError(null);
        } catch (err) {
            setError("Could not find movies. Try another name.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="home-container">
            {/* Professional Hero Section with Banner */}
            <section className="hero-section">
                <div className="hero-overlay"></div>
                
                <motion.div 
                    className="hero-content"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.span 
                        className="trending-badge"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        ● Now Streaming
                    </motion.span>
                    
                    <h1>Search. Discover. <br/> <span>Movie Mania.</span></h1>
                    
                    <div className="search-container-premium">
                        <form className="premium-search-form" onSubmit={handleEvent}>
                            <div className="input-wrapper">
                                <span className="search-icon">🔍</span>
                                <input 
                                    type="search" 
                                    placeholder='Search movies by title...' 
                                    value={search} 
                                    onChange={(e) => setSearch(e.target.value)} 
                                />
                            </div>
                            <button type="submit" className="btn-glow">Explore</button>
                        </form>
                    </div>
                </motion.div>
            </section>

            <div className="main-content">
                {error && <div className="error-card">{error}</div>}

                <div className="section-header">
                    <h2 className="title-text">
                        {search ? `Found for "${search}"` : "Trending Movies"}
                    </h2>
                    <div className="title-line"></div>
                </div>

                {loading ? (
                    <div className="movies-grid">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                            <div key={n} className="skeleton-card"></div>
                        ))}
                    </div>
                ) : (
                    <motion.div layout className='movies-grid'>
                        <AnimatePresence>
                            {movies.map((movie) => (
                                <Moviecard movie={movie} key={movie.id} />
                            ))}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Home;