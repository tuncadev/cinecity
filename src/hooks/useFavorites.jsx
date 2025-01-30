import { useState, useEffect } from "react";

const useFavorites = () => {
    const getFavoritesFromLocalStorage = () => {
        return JSON.parse(localStorage.getItem("favorites")) || [];
    };

    const [favorites, setFavorites] = useState(getFavoritesFromLocalStorage);

    const toggleFavorite = (movieId, category) => {


        let storedFavorites = getFavoritesFromLocalStorage();

        const exists = storedFavorites.some(fav => fav.id === movieId && fav.category === category);

        if (exists) {
            // Remove from favorites
            storedFavorites = storedFavorites.filter(fav => !(fav.id === movieId && fav.category === category));

        } else {
            // Add to favorites
            storedFavorites.push({ id: movieId, category });

        }

        // Update localStorage
        localStorage.setItem("favorites", JSON.stringify(storedFavorites));

        // Update React state
        setFavorites([...storedFavorites]);
    };

    const isFavorite = (movieId, category) => {
        return favorites.some(fav => fav.id === movieId && fav.category === category);
    };

    return { favorites, toggleFavorite, isFavorite };
};

export default useFavorites;
