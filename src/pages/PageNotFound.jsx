import React from 'react'
import { Link } from 'react-router-dom'

export const PageNotFound = () => {
	return (
		<div className="min-h-screen flex flex-col justify-center items-center bg-gray-900 text-white">
      {/* Icon or Image */}
      <div className="flex flex-col items-center">
        <div className="text-6xl mb-4">🎥</div>
        <h1 className="text-4xl font-bold mb-2">404 - Page Not Found</h1>
        <p className="text-gray-400 text-lg mb-6">
          Oops! The movie reel got lost. This page doesn’t exist.
        </p>
      </div>

      {/* Navigation Options */}
      <div className="flex space-x-4">
        <Link
          to="/"
          className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-medium rounded-lg transition duration-300"
        >
          Back to Home
        </Link>
        <Link
          to="/movies"
          className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition duration-300"
        >
          Browse Movies
        </Link>
      </div>
    </div>
	)
}
