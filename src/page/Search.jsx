import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { Link } from 'react-router-dom';

const tmdbAPI = axios.create({
  baseURL: 'https://api.themoviedb.org/3/search/movie',
  headers: {
    accept: 'application/json',
    Authorization:
      'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjA2YjkyY2NjMTUwYjE5MmQ0Y2VlNWUwYWMzY2Q5ZSIsIm5iZiI6MTc1MDU3MjA3Mi44ODMwMDAxLCJzdWIiOiI2ODU3OWMyODk5YWY0NzZkNDgzOThjYmQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.A9nMN6Y4t9WxolFGi_fb8GAP2YI7GJfq8HVH-GS9UUY',
  },
});

function Search() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [isLoading, setLoading] = useState(false);

  const fetchMoviesByQuery = async () => {
    if (!query.trim()) {
      setMovies([]);
      return;
    }
    setLoading(true);
    try {
      const { data } = await tmdbAPI.get('', {
        params: { query },
      });
      setMovies(data.results);
    } catch (err) {
      console.error('Error fetching movies:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      fetchMoviesByQuery();
    }, 800);
    return () => clearTimeout(delay);
  }, [query]);

  return (
    <div className="bg-black min-h-screen w-full text-white overflow-x-hidden">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 pt-24">
        <div className="bg-black flex items-center gap-3 px-3 py-2 rounded-md shadow-none border border-gray-600 w-full max-w-lg mx-auto">
          <FontAwesomeIcon icon={faMagnifyingGlass} className="text-gray-400 text-sm" />
          <input
            type="text"
            placeholder="Movies, shows and more"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full font-medium text-base bg-transparent outline-none text-white placeholder-gray-400"
          />
        </div>

        {query && (
          <div className="py-10">
            <h2 className="text-white text-sm md:text-l font-medium mb-6 ml-2 md:ml-0 tracking-wide">
              Search Results for: <span className="text-blue-400 italic">"{query}"</span>
            </h2>

            {isLoading ? (
              <span className="items-center loading loading-bars loading-xl"></span>
            ) : movies.filter((m) => m.poster_path).length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {movies
                  .filter((movie) => movie.poster_path)
                  .map((movie) => (
                    <Link key={movie.id} to={`/movie/${movie.id}`} className="block">
                      <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title || 'Untitled Movie'}
                        className="w-full h-[270px] object-cover rounded-lg shadow-md hover:scale-105 transition duration-300"
                      />
                    </Link>
                  ))}
              </div>
            ) : (
              <p className="text-gray-500 ml-2">No results found with poster.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
