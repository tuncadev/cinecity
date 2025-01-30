import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FetchMovies } from "../utils/FetchMovies";

export const GenreList = ({ genres, genreId, setGenreId, category, setIsLoading, setMovies, setTitle, title, endpoint, setEndpoint }) => {

  const location = useLocation(); // Get current route

	// Update `endpoint` when a genre is clicked
  const handleGenreClick = (genreId) => {
		let newEndpoint = "";

		if (location.pathname === "/movies/popular" && genreId !== "") {
			newEndpoint = `/discover/${category}?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${genreId}`;
		} else if (location.pathname === "/movies/toprated") {
			newEndpoint = `/discover/${category}?include_adult=false&include_video=false&language=en-US&page=1&with_genres=${genreId}&sort_by=vote_average.desc`;
		} else if (location.pathname === "/movies/upcoming") {
			newEndpoint = `/discover/${category}?include_adult=false&include_video=false&language=en-US&page=1&with_genres=${genreId}&sort_by=release_date.asc`;
		} else {
			newEndpoint = `/discover/${category}?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc&with_genres=${genreId}`;
		}

    setEndpoint(newEndpoint);
    setGenreId(genreId);
    setTitle("Movies by Genre");
  };

  // Fetch movies when `endpoint` changes
  useEffect(() => {
    if (!endpoint) return; // Prevents running on initial render

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        const moviesData = await FetchMovies(endpoint);
        setMovies(moviesData || []);
      } catch (error) {
        console.error("Error fetching movies by genre:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMovies();
  }, [endpoint]); // Runs when `endpoint` changes

  return (
    <div className="max-w-[900px] mx-auto my-4 flex gap-2 items-center justify-center flex-wrap">
      <Link
        to={`/`}
				onClick={(e) => {
					e.preventDefault();
					handleGenreClick("");
				}}
        className={`${
          genreId === "" ? "bg-lime-300" : ""
        } bg-gray-200 text-xs py-1 px-4 dark:text-gray-700 rounded`}
      >
        All
      </Link>
      {genres.map((genre) => (
        <Link
          key={genre.id}
          to={`/movies/all/${genre.id}`}
          onClick={(e) => {
            e.preventDefault();
            handleGenreClick(genre.id);
          }}
          className={`${
            genre.id === genreId ? "bg-lime-300" : ""
          } bg-gray-200 text-xs py-1 px-4 dark:text-gray-700 rounded hover:bg-amber-300`}
        >
          {genre.name}
        </Link>
      ))}
    </div>
  );
};
