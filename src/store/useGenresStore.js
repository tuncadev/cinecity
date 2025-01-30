import { create } from "zustand";
import { FetchMovies } from "../utils/FetchMovies";

export const useGenresStore = create((set) => ({
    movieGenres: {},
    tvGenres: {},
    loading: true,
    error: null,

    fetchGenres: async () => {
        try {
            const movieData = await FetchMovies("genre/movie/list");
            const tvData = await FetchMovies("genre/tv/list");

            set({
                movieGenres: movieData?.genres.reduce((acc, genre) => {
                    acc[genre.id] = genre.name;
                    return acc;
                }, {}),
                tvGenres: tvData?.genres.reduce((acc, genre) => {
                    acc[genre.id] = genre.name;
                    return acc;
                }, {}),
                loading: false,
                error: null,
            });
        } catch (err) {
            console.error("❌ Failed to fetch genres", err);
            set({ loading: false, error: err });
        }
    },
}));
