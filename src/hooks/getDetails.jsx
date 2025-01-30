import { useState, useEffect } from "react";
import { FetchMovies } from "../utils/FetchMovies";

export const useMovieDetails = (id, category) => {
	const [movieDetails, setMovieDetails] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);
 
 
	useEffect(() => {
		if (!id || !category) return;
		
		// ✅ Block fetching if the movie ID is still from the previous category
		if (id && !id.toString().startsWith(category)) {
			//console.warn(`⏳ Skipping fetch: ID ${id} might still be from previous category`);
			return;
		}
	
		setMovieDetails(null);
		setLoading(true);
	
		const fetchDetails = async () => {
			try {
 
				const data = await FetchMovies(`${category}/${id}`);
				setMovieDetails(data);
			} catch (err) {
				console.error(`❌ Fetch failed for: category=${category}, id=${id}`, err);
				setError(err);
			} finally {
				setLoading(false);
			}
		};
	
		fetchDetails();
	}, [id, category]);

	return { movieDetails, error, loading };
};
