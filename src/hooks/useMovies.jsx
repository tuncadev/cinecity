import { useState, useEffect } from "react";
import { FetchMovies } from "../utils/FetchMovies";

export const useMovies = (endpoint, dependencies = []) => {
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const data = await FetchMovies(endpoint);
        setMovies(data || []);
      } catch (err) {
        setError(err);
      }
    };

    fetchMovies();
  }, dependencies);

  return { movies, error };
};