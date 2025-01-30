import { Link } from "react-router-dom";
import defaultThumb from "../assets/images/default-thumb.jpg";
import useFavorites from "../hooks/useFavorites";

export const FavoritesCard = ({ movie, category, onRemove }) => {
    const { toggleFavorite, isFavorite, favorites } = useFavorites();

    const getPosterPath = (posterPath) => {
        return posterPath ? `https://image.tmdb.org/t/p/w400${posterPath}` : defaultThumb;
    };

    return (
        <div className="relative max-w-full sm:max-w-[250px] border rounded-lg shadow-sm bg-gray-800 border-gray-700 m-3 hover:shadow-xl hover:shadow-sky-800/60">
            <button
                onClick={() => {
                    toggleFavorite(movie.id, category);
                    if (onRemove) onRemove();
                     // Update count after removing
                }}
                className="group absolute hover:bg-pink-500 right-2 top-2 shadow-md py-1 px-2 hover:cursor-pointer bg-gray-200 rounded flex items-center justify-center"
            >
                <i
                    className={`fa-bookmark ${isFavorite(movie.id, category) ? 'fa-solid text-pink-700' : 'fa-regular text-pink-600'} group-hover:text-white`}
                    title={isFavorite(movie.id, category) ? "Remove from favorites" : "Add to favorites"}
                ></i>
            </button>

            <Link to={`/${category}/${movie.id}`} state={{ category }}>
                <img className="rounded-t-lg" src={getPosterPath(movie.poster_path)} alt={movie.name} />
            </Link>

            <div className="p-5">
                <h5 className="mb-2 text-xl font-bold tracking-tight text-white">
                    {movie.title}
                </h5>
                <p className="mb-3 text-sm font-normal text-gray-400">
                    {movie.overview ? movie.overview.slice(0, 100) + "..." : "No description available"}
                </p>
                <Link to={`/${category}/${movie.id}`} state={{ category }} 
                    className="inline-flex items-center px-3 py-2 text-xs font-medium text-center text-white bg-cyan-500 rounded-lg focus:ring-4 focus:outline-none focus:ring-blue-300 hover:shadow-lg hover:shadow-cyan-500/50">
                    Read More
                </Link>
            </div>
        </div>
    );
};
