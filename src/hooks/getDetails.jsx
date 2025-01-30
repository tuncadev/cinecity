import { useState, useEffect } from "react";
import { FetchMovies } from "../utils/FetchMovies";

export const useMovieDetails = (id, category) => {
	const [movieDetails, setMovieDetails] = useState(null);
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(true);
 

	useEffect(() => {


    if (!id || !category) {
        console.warn("⚠️ Skipping fetch: Missing ID or category.");
        return;
    }

    // ✅ Check if the ID is valid for the current category
    if (!id.toString().match(/^\d+$/)) {
        console.warn(`🚫 Skipping fetch: ID '${id}' is invalid.`);
        return;
    }

    // ✅ Ensure the API request is valid for the selected category
    if (category !== "movie" && category !== "tv") {
        console.warn(`🚫 Skipping fetch: Invalid category '${category}'`);
        return;
    }

    setMovieDetails(null);
    setLoading(true);

    const fetchDetails = async () => {
        try {


            const data = await FetchMovies(`${category}/${id}`);

            if (data) {

                setMovieDetails(data);
            } else {
                console.warn("⚠️ No data returned from FetchMovies.");
            }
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
