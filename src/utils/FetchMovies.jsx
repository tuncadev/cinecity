import React from 'react';

export const FetchMovies = (endpoint) => {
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

  return fetch(endPointUrl, options)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
 
    // Return `results` if present, otherwise return `data` directly
    return data.results || data;
  })
  .catch((error) => {
    console.error("Failed to fetch movies:", error);
    return null; // Return null on error
  });
};
