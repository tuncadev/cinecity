import React, { useEffect, useState } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { FetchMovies } from "../utils/FetchMovies";
import defaultThumb from "../assets/images/default-thumb.jpg"
import useFavorites from "../hooks/useFavorites";

export const MovieDetails = () => {
	
	const { favorites, toggleFavorite, isFavorite } = useFavorites();
	const getPosterPath = (posterPath) => {
		return posterPath
			? `https://image.tmdb.org/t/p/w300${posterPath}`
			: defaultThumb;
	};

  const { id } = useParams(); // Extract the movie ID from the URL
  const location = useLocation(); // Access the state from the link
 
  const { category } = location.state || {}; // Safely extract `category`, defaulting to undefined
 
  const [movie, setMovie] = useState(null); // Initialize movie state as null

	const movieRating = movie?.vote_average
  ? Math.round(movie.vote_average * 10) / 10 // Round to 1 decimal place
  : "";

	const movieVotes = movie?.vote_count ? movie.vote_count : "";
	const releaseDate = movie?.release_date ? movie.release_date : movie?.first_air_date;
	const dateText = movie?.release_date ? "Release date: " : "First air date: ";
	const formattedDate = releaseDate 
  ? releaseDate.split("-").slice(1).join("-") + `-${releaseDate.split("-")[0]}`
  : "Invalid date";
	const lastAirDate = movie?.last_air_date ? movie?.last_air_date.split("-").slice(1).join("-") + `-${movie?.last_air_date.split("-")[0]}`
	: "";
	const nextEpisodeAir = movie?.next_episode_to_air ? movie?.next_episode_to_air.air_date.split("-").slice(1).join("-") + `-${movie?.next_episode_to_air.air_date.split("-")[0]}` : "";
  useEffect(() => {
    async function loadMovieDetails() {
      if (!category || !id) {
        console.error("Trending category or movie ID is missing.");
        return;
      }
			setMovie(null);
      try {
        const movieData = await FetchMovies(`${category}/${id}`);
 
        setMovie(movieData); // Update state with fetched movie data
 
      } catch (error) {
        console.error("Failed to fetch movie details:", error);
      }
    }

    loadMovieDetails();
  }, [category, id]);  

  if (!movie) {
    return <div>Loading...</div>; // Show a loading message while fetching data
  }

  return (
    <section className="flex flex-col justify-center items-center text-center sm:flex-row gap-12 py-8 px-4">
			<div className="">
				<img
					src={getPosterPath(movie.poster_path)}
					alt={movie.title || movie.name}
					className="rounded-lg  max-w-[560px]"
				/>
			</div>
			<div className="flex flex-col py-4 px-3 text-center sm:text-left">
				<div className="flex items-center gap-4">
					<h1 className="font-bold text-3xl text-sky-700 dark:text-sky-300">
						{movie.title || movie.name}
					</h1>
					<button
						onClick={() => toggleFavorite(movie.id, category)}
						className={`group ${isFavorite(movie.id, category)  ? 'bg-pink-700' : 'fa-regular dark:bg-sky-100 bg-sky-600 '} hover:bg-pink-500 right-2 top-2 shadow-md py-1 px-2 hover:cursor-pointer rounded flex items-center justify-center`}
						>
						<i
							className={`fa-bookmark ${isFavorite(movie.id, category)  ? 'fa-solid text-sky-100' : 'fa-regular dark:text-pink-600 text-sky-100'} group-hover:text-white`}
							title={isFavorite(movie.id, category)  ? `Remove from favorites` : `Add to favorites`}></i>
					</button>
				</div>
				<span className="text-xs  dark:text-sky-100">
					{dateText} {formattedDate}</span>
					{movie.last_air_date && (
						<span className="text-xs  dark:text-sky-100">
							Last air date: {lastAirDate}
						</span>
					)}
					{movie.next_episode_to_air && (
						<span className="text-xs  dark:text-sky-100">  Next episode: {nextEpisodeAir}</span>
					)}
				{ movie.title !== movie.original_title ? 
					<h2 className="text-xs">
						<span className="font-semibold text-amber-700  dark:text-sky-100">Original title: </span>
						{movie.original_title}
					</h2> : ""
				}
				<p className="py-4 dark:text-sky-100">{movie.overview}</p>
				<div className="flex flex-wrap md:flex-row gap-2 justify-center md:justify-start">
					{ movie.genres.map((genre) => 
					<span key={genre.id} className="border-1 border-sky-300 py-1 px-3 text-xs rounded   dark:text-sky-100">	{genre.name} </span>
					)}
				</div>
				<div className="mt-4 text-sm dark:text-sky-100">
				<i className="fa-solid fa-star mr-2 text-amber-500 dark:text-sky-100"></i>{movieRating} rating
				</div>
				<div className="text-sm dark:text-sky-100">
				<i className="fa-solid fa-check-to-slot mr-2   text-green-700"></i>{movieVotes} total votes
				</div>
				<div className="text-sm text-amber-600   dark:text-sky-100">
					<Link 
						onClick={(e) => {
							e.preventDefault(); // Prevent default navigation
							window.open(`https://www.imdb.com/title/${movie.imdb_id}` , "_blank"); // Open the link in a new tab
						}}>
						<i className="fa-solid fa-up-right-from-square mr-2 "></i> IMDB link
					</Link>
				</div>
			</div>
      
      
    </section>
  );
};
