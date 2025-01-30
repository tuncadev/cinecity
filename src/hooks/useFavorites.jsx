import { useState } from "react";

const useFavorites = () => {
    const getFavoritesFromLocalStorage = () => {
        return JSON.parse(localStorage.getItem("favorites")) || [];
    };

    const [favorites, setFavorites] = useState(getFavoritesFromLocalStorage);

    const toggleFavorite = (movieId, category) => {
        let storedFavorites = getFavoritesFromLocalStorage();

        const exists = storedFavorites.some(fav => fav.id === movieId && fav.category === category);

        if (exists) {
            storedFavorites = storedFavorites.filter(fav => !(fav.id === movieId && fav.category === category));
        } else {
            storedFavorites.push({ id: movieId, category });
        }

        localStorage.setItem("favorites", JSON.stringify(storedFavorites));

        // Ensure React state updates correctly
        setFavorites([...storedFavorites]);
    };

    const removeFavorite = (movieId, category) => {
        let storedFavorites = getFavoritesFromLocalStorage();
        storedFavorites = storedFavorites.filter(fav => !(fav.id === movieId && fav.category === category));

        localStorage.setItem("favorites", JSON.stringify(storedFavorites));

        // Ensure React state updates correctly
        setFavorites([...storedFavorites]);
    };

    const isFavorite = (movieId, category) => {
        return favorites.some(fav => fav.id === movieId && fav.category === category);
    };

    return { favorites, toggleFavorite, removeFavorite, isFavorite };
};

export default useFavorites;
