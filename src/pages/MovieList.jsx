"use client";
import { useEffect, useState } from "react";
import { GenreList, MovieCard } from "../components";
import { FetchMovies } from "../utils/FetchMovies";
import { IntervalRadio } from "../components/IntervalRadio";
import { useLocation } from "react-router-dom";
import { useGenresStore } from "../store/useGenresStore";

export const MovieList = (sortCategory) => {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("Trending");
  const [interval, setInterval] = useState("day");
  const [category, setCategory] = useState("movie");
  const [genres, setGenres] = useState([]);
  const [genreId, setGenreId] = useState("");
  const [isLoading, setIsLoading] = useState(false); // Loading state
	const [endpoint, setEndpoint] = useState(`trending/${category}/${interval}`);
  const location = useLocation();
 
  const trendString = category === "movie" ? "Movies" : "Tv Shows";
	const { fetchGenres } = useGenresStore();

    useEffect(() => {
        fetchGenres();
    }, []);

  // Fetch genres once or when category changes
  useEffect(() => {
    async function loadGenres() {
      try {
				setIsLoading(true);
        const genresData = await FetchMovies(`genre/${category}/list`);
        setGenres(genresData.genres || []);
				setIsLoading(false);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    }

    loadGenres();
  }, [category]);


  // Fetch movies whenever location or state changes
  useEffect(() => {
    async function loadMovies() {
      let currentEndpoint = "";
			setMovies([]);
      if (location.pathname === "/movies/popular") {
        setTitle("Popular");
        setGenreId("");
        setEndpoint(`/${category}/popular`);
      } else if (location.pathname === "/movies/toprated") {
        setTitle("Top rated");
        setGenreId("");
        setEndpoint(`/${category}/top_rated`);
      } else if (location.pathname === "/movies/upcoming") {
        setTitle("Upcoming");
        setGenreId("");
        setEndpoint(`/${category}/upcoming`);
      } else if (location.pathname === "/") {
        setTitle("Trending");
        setEndpoint(`trending/${category}/${interval}`);
      }
			try {
				setIsLoading(true); // Start loading
			try {
				const moviesData = await FetchMovies(endpoint);
				setMovies(moviesData || []);
 
			} catch (error) {
				console.error("Error fetching movies:", error);
			} finally {
				setIsLoading(false); // Ensure loading stops even on error
			}
			} catch (error) {
				console.error("Error fetching movies:", error);
				setIsLoading(false); // Ensure loading stops even on error
			}
    }

    loadMovies();
  }, [interval, category, location.pathname]);

  return (
    <section className="max-w-7xl mx-auto py-7">
      <h1 className="font-bold text-2xl uppercase text-sky-600 pb-3 mb-2 dark:text-amber-100">
        {title} {genreId === "" ? trendString : ""}
      </h1>
      {genreId && (
        <h2 className="underline font-semibold text-gray-600 dark:text-sky-100">
          {genres.map((genre) => (genre.id === genreId ? genre.name : ""))}
        </h2>
      )}
      <div className="max-w-[900px] mx-auto my-4 flex gap-2 items-center justify-center flex-wrap">
        <GenreList
          genres={genres}
          genreId={genreId}
          setGenreId={setGenreId}
          category={category}
          setMovies={setMovies}
          setTitle={setTitle}
          title={title}
					interval={interval}
					setInterval={setInterval}
					endpoint={endpoint}
					setEndpoint={setEndpoint}
					setIsLoading={setIsLoading}
        />
      </div>

      <div>
        <IntervalRadio
          interval={interval}
          setInterval={setInterval}
          category={category}
          setCategory={setCategory}
          title={title}
          genreId={genreId}
          setGenreId={setGenreId}
					setMovies={setMovies}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center mt-10">
          <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
				<div className="flex justify-center flex-wrap mt-4">
				{movies.length > 0 ? (
					movies.map((movie) => (
						<MovieCard key={movie.id} movie={movie} category={category} sortCategory={sortCategory} />
					))
				) : (
					<div className="text-center text-gray-500 font-semibold">
						No movies found.
					</div>
				)}
			</div>
      )}
    </section>
  );
};