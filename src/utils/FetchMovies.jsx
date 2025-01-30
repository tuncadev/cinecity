import React from 'react';

export const FetchMovies = async (endpoint) => {
  const apiKey = import.meta.env.VITE_SOME_KEY; // Keep API key logic the same
	const endUrl = import.meta.env.VITE_FETCH_URL;
 
	const endPointUrl = endUrl + "/" + endpoint;
 
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
  };

  try {
		const response = await fetch(endPointUrl, options);
		if (!response.ok) {
			throw new Error(`Error: ${response.status}`);
		}
		const data = await response.json();
		console.log(data);
		return data;
	} catch (error) {
		console.error("Failed to fetch movies:", error);
		return null;
	}
};
