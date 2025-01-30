import { useState, useEffect } from "react";
import { FetchMovies } from "../utils/FetchMovies";

export const useGenres = (trending) => {
  const [genres, setGenres] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await FetchMovies(`genre/${trending}/list`);
        setGenres(data.genres || []);
      } catch (err) {
        setError(err);
      }
    };

    fetchGenres();
  }, [trending]);

  return { genres, error };
};