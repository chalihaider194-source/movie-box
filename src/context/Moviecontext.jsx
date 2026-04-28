import { useContext, createContext, useEffect, useState } from "react";

export const Moviecontext = createContext();
export const usemovieContext = () => useContext(Moviecontext);

export const MovieProvider = ({ children }) => {
    // Initial state directly localStorage se check karna behtar hai
    const [favorite, setFavorite] = useState(() => {
        const storeFav = localStorage.getItem("favorites");
        return storeFav ? JSON.parse(storeFav) : [];
    });

    // Jab bhi favorite change ho, localStorage update ho jaye
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorite));
    }, [favorite]);

    // Add to Fav with Duplicate Check
    function addTofav(movie) {
        setFavorite((prev) => {
            // Check karein ke movie pehle se toh nahi hai
            if (prev.some((fav) => fav.id === movie.id)) return prev;
            return [...prev, movie];
        });
    }

    // Remove from Fav
    function removeFav(movieId) {
        setFavorite((prev) => prev.filter((movie) => movie.id !== movieId));
    }

    // Is Favorite Check
    function isFav(movieId) {
        return favorite.some((movie) => movie.id === movieId);
    }

    const value = {
        favorite,
        addTofav,
        removeFav,
        isFav
    };

    return (
        <Moviecontext.Provider value={value}>
            {children}
        </Moviecontext.Provider>
    );
};