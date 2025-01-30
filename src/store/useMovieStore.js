import { create } from "zustand";

export const useMovieStore = create((set) => ({
  category: "movie", // Default category
  movies: [],
  loading: false,
  
  // ✅ Set category & clear movies when switching (prevents stale IDs)
  setCategory: (newCategory) =>
    set((state) => {
      if (state.category !== newCategory) {
        return { category: newCategory, movies: [] }; // Reset movies on category switch
      }
      return state;
    }),

  // ✅ Set movies after fetching
  setMovies: (movies) => set({ movies }),

  // ✅ Set loading state
  setLoading: (loading) => set({ loading }),
}));
