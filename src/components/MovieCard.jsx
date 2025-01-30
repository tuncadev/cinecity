import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import defaultThumb from "../assets/images/default-thumb.jpg";

import useFavorites from "../hooks/useFavorites";
import React, { memo } from "react";
import { useGenresStore } from "../store/useGenresStore";

const MovieCardComponent = ({ movie, category }) => {
    const { favorites, toggleFavorite, isFavorite } = useFavorites();
		const validId = movie?.id ? movie.id : null;
		const validCategory = category || "movie";
		

		const { movieGenres, tvGenres, loading } = useGenresStore();


    const genreNames = movie.genre_ids
        ?.map((id) => (category === "movie" ? movieGenres[id] : tvGenres[id]))
        .filter(Boolean) // Remove undefined values
        .join(", ");

		// ✅ Logs movie details only when they change
		const sortCategory = localStorage.getItem("sort") || "";
 
    const getPosterPath = (posterPath) => {
        return posterPath
            ? `https://image.tmdb.org/t/p/w400${posterPath}`
            : defaultThumb;
    };

    const maxLength = 100;
    const trimmedOverview =
        movie.overview.length > maxLength
            ? `${movie.overview.slice(0, maxLength)}...`
            : movie.overview;

 

    return (
        <div className="relative max-w-full sm:max-w-[250px] border rounded-lg shadow-sm bg-gray-800 border-gray-700 m-3 hover:shadow-xl hover:shadow-sky-800/60">
					{sortCategory && (
						<div className="absolute top-2 left-2  text-xs ">
							<div className=" py-1 px-4 rounded bg-amber-300 text-gray-700 ">
								{sortCategory}
							</div>
							<div className=" mt-1 text-left px-4 rounded bg-sky-200 text-gray-800"><i className="fa-solid fa-star mr-2 text-amber-500 dark:text-sky-100"></i> {movie.vote_average} </div>
						</div>

					)}
					
            <button
                onClick={() => toggleFavorite(movie.id, category)}
                className="group absolute hover:bg-pink-500 right-2 top-2 shadow-md py-1 px-2 hover:cursor-pointer bg-gray-200 rounded flex items-center justify-center"
            >
                <i
                    className={`fa-bookmark ${isFavorite(movie.id, category) ? 'fa-solid text-pink-700' : 'fa-regular text-pink-600'} group-hover:text-white`}
                    title={isFavorite(movie.id, category) ? "Remove from favorites ": "Add to favorites"}
                ></i>
            </button>
            <Link to={`/${category}/${movie.id}`} state={{ category: category }}>
                <img className="rounded-t-lg" src={getPosterPath(movie.poster_path)} alt={movie.name} />
            </Link>

            <div className="p-2 text-xs text-gray-300 flex flex-wrap justify-center items-center gap-1 border-b border-b-sky-900/20">
	
						<div className="movie-card">
            <h3>{movie.title || movie.name}</h3>
            <p>{loading ? "Loading genres..." : genreNames}</p>
        </div>
            </div>

            <div className="p-5">
                <Link to={`/${category}/${movie.id}`} state={{ category: category }}>
                    <h5 className="mb-2 text-xl font-bold tracking-tight text-white">
                        {movie.title}
                    </h5>
                </Link>
                <p className="mb-3 text-sm font-normal text-gray-400">
                    {trimmedOverview}
                </p>
                <Link to={`/${category}/${movie.id}`}
                    className="inline-flex items-center px-3 py-2 text-xs font-medium text-center text-white bg-cyan-500 rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300 hover:shadow-lg hover:shadow-cyan-500/50">
                    Read More
                </Link>
            </div>
        </div>
    );
};
export const MovieCard = memo(MovieCardComponent);