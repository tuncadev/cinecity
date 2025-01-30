import React, { useEffect, useState } from "react";
import useFavorites from "../hooks/useFavorites";
import { FetchMovies } from "../utils/FetchMovies";
import { FavoritesCard } from "../components/FavoritesCard";

export const Favorites = () => {
    const [category, setCategory] = useState("movie");
    const { favorites } = useFavorites();
    const [movies, setMovies] = useState([]);
    const [forceUpdate, setForceUpdate] = useState(0);
    const [movieCount, setMovieCount] = useState(0);
    const [tvCount, setTvCount] = useState(0);

    const updateCounts = (updatedFavorites) => {
			setMovieCount(updatedFavorites.filter(fav => fav.category === "movie").length);
			setTvCount(updatedFavorites.filter(fav => fav.category === "tv").length);
		};

 
    useEffect(() => {
        const fetchFavorites = async () => {
            const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
            const filteredFavorites = storedFavorites.filter(fav => fav.category === category);

            if (filteredFavorites.length === 0) {
                setMovies([]);
                return;
            }

            const movieDetails = await Promise.all(
                filteredFavorites.map(async (fav) => {
                    const movieData = await FetchMovies(`${fav.category}/${fav.id}`);
                    return movieData;
                })
            );

            setMovies([...movieDetails]);
						updateCounts(favorites);
        };

        fetchFavorites();
    }, [favorites, category, forceUpdate]);

    return (
			<section>
				<h1 className="text-3xl font-bold text-sky-900 p-2">My Favorites</h1>
				<div className="flex items-center justify-center gap-4">
						<button
								onClick={() => setCategory("movie")}
								className={`${category === "movie" ? "bg-sky-400 text-gray-800" : "border-1 border-gray-300 text-gray-400"} text-xs py-2 px-4 rounded font-semibold shadow-md hover:cursor-pointer hover:bg-amber-300 hover:text-gray-600`}
						>
								Movies ({movieCount})
						</button>
						<button
								onClick={() => setCategory("tv")}
								className={`${category === "tv" ? "bg-sky-400 text-gray-800" : "border-1 border-gray-300 text-gray-400"} text-xs py-2 px-4 rounded font-semibold shadow-md hover:cursor-pointer hover:bg-amber-300 hover:text-gray-600`}
						>
								Tv Shows ({tvCount})
						</button>
				</div>

				<div className="container mx-auto p-4 flex justify-center">
						{movies.length > 0 ? (
								<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-center text-center">
										{movies.map((movie) => (
												<FavoritesCard 
														key={movie.id} 
														movie={movie} 
														category={category} 
														onRemove={() => setForceUpdate(prev => prev + 1)}
 
														movieCount={movieCount}
														setMovieCount={setMovieCount}
														tvCount={tvCount}
														setTvCount={setTvCount}		
														
												/>
										))}
								</div>
						) : (
								<div className="text-gray-400 text-center py-10">No favorites yet.</div>
						)}
				</div>
			</section>
    );
};
