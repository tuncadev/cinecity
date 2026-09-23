import { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { FetchMovies } from "../utils/FetchMovies";
import defaultThumb from "../assets/images/default-thumb.jpg"

export const Search = () => {

	const getPosterPath = (posterPath) => {
				return posterPath
					? `https://image.tmdb.org/t/p/w200${posterPath}`
					: defaultThumb;
			};
	const maxLength = 80;
	const trimmedOverview = (result) => {
		if(result.length > maxLength) {
			return`${result.slice(0, maxLength)}...`;
		}
		return result;
	}
	const resultDetails = (result) => {
		return {
			movieRating: result?.vote_average
				? Math.round(result.vote_average * 10) / 10
				: "N/A",
			movieVotes: result?.vote_count ? result.vote_count : "N/A",
			releaseDate: result?.release_date ? result.release_date : "N/A",
		};
	};
  const location = useLocation();
  const [category, setCategory] = useState("movie"); // Default category
  const [query, setQuery] = useState(""); // Search term
  const [results, setResults] = useState([]);

  // Get the "term" from query parameters
  const searchParams = new URLSearchParams(location.search);
  const term = searchParams.get("term");

  // Update `query` whenever `term` changes
  useEffect(() => {
    if (term) {
      setQuery(term);
    }
  }, [term]);

  // Fetch search results whenever `query` changes
  useEffect(() => {
    const loadResults = async () => {
      if (!query) return; // Avoid empty queries
      const endpoint = `search/${category}?query=${query}&include_adult=false`;
      try {
        const searchResults = await FetchMovies(endpoint);
        setResults(searchResults || []);
 
      } catch (error) {
        console.error("Error fetching search results:", error);
      }
    };

    loadResults();
  }, [category, query]);

  return (
    <section className="pb-10">
			<div className="border-b border-b-gray-200 dark:border-b-gray-700 py-2 max-w-[1000px] m-auto">
      	<h1 className="font-semibold text-3xl dark:text-white">Search Results for: <span className="text-indigo-800 dark:text-indigo-100">&quot;{query}&quot;</span></h1>
			</div>
			<div className="py-4 flex  max-w-[1200px] m-auto items-center">
				<input 
					onChange={(e) => setQuery(e.target.value)} 
					type="text" 
					className="dark:text-sky-100 hover:border-1 hover:border-amber-300 border-gray-300 border-1 rounded text-sm py-2 px-4 w-96 invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20 text-gray-700" 
					placeholder="Search..." 
					maxLength={45} />
				<button onClick={()=>setCategory("movie")} className={`${category === "movie" ? "bg-sky-400 text-gray-800" : "border-1 border-gray-300 text-gray-400"} ml-8 text-xs py-2 px-4 rounded font-semibold shadow-md hover:cursor-pointer hover:bg-amber-300 hover:text-gray-600`}>
					Movies
				</button>
				<button onClick={()=>setCategory("tv")} className={`${category === "tv" ? "bg-sky-400 text-gray-800" : "border-1 border-gray-300 text-gray-400"} ml-8 text-xs  py-2 px-4 rounded font-semibold shadow-md hover:cursor-pointer hover:bg-amber-300  hover:text-gray-600`}>
					Tv Shows 
				</button>
			</div>
			<div className="flex text-sm justify-center max-w-[1200px] m-auto">
				{results.length > 0 ? (
					<ul className="flex gap-2 justify-center sm:gap-x-4 sm:gap-y-8 flex-col sm:flex-row flex-wrap mt-4">
						{
						results.map((result) => {
							const details = resultDetails(result); 
							return (
								<li key={result.id} className="max-w-96 dark:bg-gray-900 overflow-hidden">
									<Link 
										className="group overflow-hidden rounded"
										to={`/movie/${result.id}`} 
										state={{ category: category }}>
										<div className="flex border-2 border-sky-200 dark:border-sky-900 w-96  shadow-lg   items-stretch h-full group-hover:shadow-xl group-hover:bg-amber-300 dark:group-hover:bg-sky-800 group-hover:border-2 group-hover:border-amber-300 dark:group-hover:border-sky-800 ">
											{/* Image Section */}
											<div className="flex w-1/3 h-full">
											
													<img
														className="max-w-30 object-cover h-full" 
														src={getPosterPath(result.poster_path)}
														alt={result.name}
													/>
												
											</div>
											{/* Content Section */}
					
											<div className="flex flex-col text-left px-4 py-2 gap-2 w-2/3">
												<h2 className="font-semibold dark:text-amber-300">
													{result.title || result.name} ({result.release_date || "N/A"})
												</h2>
												<p className="dark:text-white">{trimmedOverview(result.overview)}</p>
												<div className="flex flex-col">
													<div className="text-sm dark:text-sky-100">
														<i className="fa-solid fa-star mr-2 text-amber-500"></i>{details.movieRating ? details.movieRating : "0"} rating
													</div>
													<div className="text-sm dark:text-sky-100">
														<i className="fa-solid fa-check-to-slot mr-2   text-green-700"></i>{details.movieVotes ? details.movieVotes : "0"} total votes
													</div>
													<div className="text-sm text-amber-600 dark:text-sky-100">
														<Link 
														className="hover:text-gray-600 dark:hover:text-amber-300"
															onClick={(e) => {
																e.preventDefault(); // Prevent default navigation
																window.open(`https://www.imdb.com/title/${details.imdb_id ? result.imdb_id : ""}` , "_blank"); // Open the link in a new tab
															}}>
															<i className="fa-solid fa-up-right-from-square mr-2 "></i> IMDB link
														</Link>
													</div>
												</div>
											</div>
										</div>
									</Link>
								</li>
							)}
						)}
					</ul>
				) : (
					<p>No results found.</p>
				)}
			</div>

    </section>
  );
};
