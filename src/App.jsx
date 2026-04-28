import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Favorites from './Pages/Favorites';
import Home from './Pages/Home';
import Loader from './components/Loader';

const App = () => {
  const [loading, setLoading] = useState(true);
  const location = useLocation(); // Page transitions ke liye zaruri hai

  useEffect(() => {
    // Artificial delay for branding, real apps mein ye assets loading par depend karta hai
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-wrapper">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <motion.div 
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <main className="page-content">
              {/* AnimatePresence for Page Transitions */}
              <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                  <Route path='/' element={<Home />} />
                  <Route path='/favorites' element={<Favorites />} />
                </Routes>
              </AnimatePresence>
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;