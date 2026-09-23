import { Routes, Route } from "react-router-dom";
import  { MovieList, MovieDetails, Search, PageNotFound, Favorites } from "../pages";

export const AllRoutes = () => {
	return (
		<>
			<Routes>
				<Route path="/" element={<MovieList />} />
				<Route path="/movie/:id" element={<MovieDetails />} />
				<Route path="/tv/:id" element={<MovieDetails />} />
				<Route path="/movies" element={<MovieList />} />
				<Route path="/movies/popular" element={<MovieList />} />
				<Route path="/movies/toprated" element={<MovieList />} />
				<Route path="/movies/upcoming" element={<MovieList />} />
				<Route path="/movies/genre/:id" element={<MovieList />} />
				<Route path="/movies/*" element={<PageNotFound />} />
				<Route path="/search" element={<Search />} />
				<Route path="/favorites" element={<Favorites />} />
				<Route path="*" element={<PageNotFound />} />
			</Routes>
		</>
	)
}

export default AllRoutes
