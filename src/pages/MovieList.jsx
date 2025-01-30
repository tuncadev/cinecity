"use client";
import { useEffect, useState } from "react";
import { GenreList, MovieCard } from "../components";
import { FetchMovies } from "../utils/FetchMovies";
import { IntervalRadio } from "../components/IntervalRadio";
import { Link, useLocation } from "react-router-dom";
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
	const results = movies.results ? movies.results : [];
  const trendString = category === "movie" ? "Movies" : "Tv Shows";
	const { fetchGenres } = useGenresStore();
	const [page, setPage] = useState(1);

  useEffect(() => {
    if (genres.length === 0) {
        fetchGenres();
    }
}, [category]); 
 
	const handlePageChange = (newPage) => {
		console.log(`${newPage} | ${page}`);
		console.log(`${endpoint}`);
    if (newPage < 1) return;
    setPage(newPage);
};
useEffect(() => {
	setPage(1); // ✅ Reset page to 1 when changing category or menu
}, [category, genreId, location.pathname]); // ✅ Triggers reset when these change
useEffect(() => {
	const loadGenres = async () => {
			setIsLoading(true);
			try {
					const genresData = await FetchMovies(`genre/${category}/list`);
					setGenres(genresData.genres || []);
			} catch (error) {
					console.error("Error fetching genres:", error);
			} finally {
					setIsLoading(false);
			}
	};

	loadGenres();
}, [category]); //  

useEffect(() => {
	// Construct endpoint **without calling setEndpoint inside useEffect**
	const baseEndpoint = location.pathname === "/movies/popular"
			? `/${category}/popular`
			: location.pathname === "/movies/toprated"
			? `/${category}/top_rated`
			: location.pathname === "/movies/upcoming"
			? `/${category}/upcoming`
			: `trending/${category}/${interval}`;

	const finalEndpoint = `${baseEndpoint}?page=${page}`;

	// Fetch movies **without updating state that causes re-renders**
	const loadMovies = async () => {
			setIsLoading(true);
			try {
					const moviesData = await FetchMovies(finalEndpoint);
					setMovies(moviesData || []);
			} catch (error) {
					console.error("Error fetching movies:", error);
			} finally {
					setIsLoading(false);
			}
	};

	loadMovies();
}, [interval, category, location.pathname, page]); // 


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
			
					{results.length > 0 ? (
						results.map((movie) => (							
							<MovieCard key={movie.id} movie={movie} category={category} sortCategory={sortCategory} />
						))
					) : (
						<div className="text-center text-gray-500 font-semibold">
							No movies found.
						</div>
					)}
				</div>
      )}
			<div className="flex justify-center mt-6">
				<button 
					disabled={page === 1}
					onClick={() => handlePageChange(page - 1)}
					className="px-4 py-2 mx-2 bg-gray-700 text-white rounded disabled:opacity-50"
					>
						Previous
				</button>

				<span className="text-lg font-semibold mx-4">Page {page}</span>

				<button 
						onClick={() => handlePageChange(page + 1)}
						className="px-4 py-2 mx-2 bg-gray-700 text-white rounded"
				>
						Next
				</button>
			</div>
    </section>
  );
};