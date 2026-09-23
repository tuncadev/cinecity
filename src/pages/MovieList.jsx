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
	const [totalPages, setTotalPages] = useState(1); // Track total pages
  useEffect(() => {
    if (genres.length === 0) {
        fetchGenres();
    }
}, [category]); 
 
	const handlePageChange = (newPage) => {

    if (newPage < 1) return;
    setPage(newPage);
};
useEffect(() => {
	setPage(1); //   Reset page to 1 when changing category or menu
}, [category, genreId, location.pathname]); //   Triggers reset when these change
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
const getPaginationButtons = () => {
	const pages = [];
	
	if (totalPages <= 5) {
			// Show all pages if there are 5 or fewer
			for (let i = 1; i <= totalPages; i++) {
					pages.push(i);
			}
	} else {
			pages.push(1); // Always show first page

			if (page > 3) pages.push("..."); // Ellipsis before current pages

			// Add current page, and 1 before and after
			for (let i = Math.max(2, page - 1); i <= Math.min(page + 1, totalPages - 1); i++) {
					pages.push(i);
			}

			if (page < totalPages - 2) pages.push("..."); // Ellipsis after current pages

			pages.push(totalPages); // Always show last page
	}

	return pages;
};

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
					setTotalPages(moviesData.total_pages > 500 ? 500 : moviesData.total_pages);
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
			
			<div className="flex justify-center mt-6 gap-2">
    <button 
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className={`px-3 py-2 bg-gray-700 text-white rounded disabled:opacity-50 ${page === 1 ? "hover:cursor-default" : "hover:cursor-pointer"}`}
    >
        Previous
    </button>

    {getPaginationButtons().map((p, index) => (
        <button
            key={index}
            onClick={() => typeof p === "number" && setPage(p)}
            className={`px-3 py-2 rounded ${page === p ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"} ${p !== "..." ? "hover:cursor-pointer" : "hover:cursor-default"}`}
            disabled={p === "..."}
        >
            {p}
        </button>
    ))}

    <button 
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className={`px-3 py-2 bg-gray-700 text-white rounded disabled:opacity-50 ${page === totalPages ? "hover:cursor-default" : "hover:cursor-pointer"}`}
    >
        Next
    </button>
</div>

		</section>
  );
};