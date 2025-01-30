import React from 'react'
import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';
export const IntervalRadio = ({ interval, setInterval, category, setCategory, title, genreId, setGenreId, setMovies }) => {
 
	const [hidden, setHidden] = useState("hidden");
	const isUpcoming = location.pathname === "/movies/upcoming";
 
	return (
		<>

		<div className="max-w-[900px] m-auto text-sm flex justify-between px-4">
			<div className="flex flex-row justify-center items-center">
				<div className="flex items-center  me-4">
					<input
						onChange={() => {
							setMovies([]);  
							setTimeout(() => setCategory("movie"), 10); // ✅ Delay category update slightly
							setGenreId("");
						}}
						id="movie-radio"
						type="radio"
						name="trending-movie-radio"
						checked={category === "movie"}
						className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:text-sky-100"
					/>
					<label htmlFor="trending-movie-radio" className="ms-2  text-xs font-medium text-gray-900 dark:text-sky-100">
						Movies
					</label>
				</div>
				{!isUpcoming && (
					<div className="flex items-center  dark:text-sky-100 text-gray-900">
						<input
							onChange={() => {
								setMovies([]);  
								setTimeout(() => setCategory("tv"), 10); // ✅ Delay category update slightly
								setGenreId("");
							}}
							id="tv-radio"
							type="radio"
							name="trending-tv-radio"
							checked={category === "tv"}
							className="w-4 h-4  bg-gray-100 border-gray-300 focus:ring-blue-500 dark:text-dky-100"
						/>
						<label htmlFor="trending-tv-radio" className="ms-2  text-xs font-medium ">
							Tv Shows
						</label>
					</div>
				)}
				
			</div>
			{ (location.pathname === "/" && genreId === "") && (
			<div className="flex flex-row justify-center items-center">
				<div className="flex flex-row">
					<div className="flex items-center me-4">
						<input
							onChange={() => setInterval("day")}
							id="day-radio"
							type="radio"
							name="day-radio"
							checked={interval === "day"}
							className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
						/>
						<label htmlFor="day-radio" className="ms-2  text-xs font-medium text-gray-900 dark:text-sky-100">
							Today
						</label>
					</div>
					<div className="flex items-center">
						<input
							onChange={() => setInterval("week")}
							id="week-radio"
							type="radio"
							name="week-radio"
							checked={interval === "week"}
							className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500"
						/>
						<label htmlFor="week-radio" className="ms-2  text-xs font-medium text-gray-900 dark:text-sky-100">
							This week
						</label>
					</div>
				</div>
			</div>
			)}
		</div>

			
</>
	)
}
