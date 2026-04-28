const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

// Helper function to handle response errors
const handleResponse = async (response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.status_message || `HTTP Error: ${response.status}`);
    }
    return response.json();
};

/**
 * Fetch Popular Movies
 * Professional apps use 'AbortController' for better memory management
 */
export const MoviePopular = async () => {
    try {
        const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
        const data = await handleResponse(response);
        return data.results || [];
    } catch (error) {
        console.error("API Error (Popular):", error.message);
        throw error; // Throwing so UI can catch and show error to user
    }
};

/**
 * Search Movies
 * Using encodeURIComponent to handle special characters in search
 */
export const MovieSearch = async (query) => {
    if (!query) return [];
    
    try {
        const response = await fetch(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&include_adult=false`
        );
        const data = await handleResponse(response);
        return data.results || [];
    } catch (error) {
        console.error("API Error (Search):", error.message);
        throw error;
    }
};