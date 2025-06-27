import React, { useEffect, useState } from "react";
import axios from "axios";
import Popup from "../components/Popup.jsx";
import Footer from "../components/Footer.jsx";
import Spinner from "../assets/tube-spinner.svg"; // ✅ Import spinner

function Film() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const url =
    "https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc";

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjA2YjkyY2NjMTUwYjE5MmQ0Y2VlNWUwYWMzY2Q5ZSIsIm5iZiI6MTc1MDU3MjA3Mi44ODMwMDAxLCJzdWIiOiI2ODU3OWMyODk5YWY0NzZkNDgzOThjYmQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.A9nMN6Y4t9WxolFGi_fb8GAP2YI7GJfq8HVH-GS9UUY",
    },
  };

  useEffect(() => {
    const fetchTrendingMovies = async () => {
      try {
        const res = await axios.get(url, options);
        // ⏳ Tambahkan delay 2 detik
        setTimeout(() => {
          setMovies(res.data.results.slice(0, 20));
          setLoading(false);
        }, 2000);
      } catch (error) {
        console.error("Gagal mengambil film trending:", error);
        setLoading(false);
      }
    };
    fetchTrendingMovies();
  }, []);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleClosePopup = () => {
    setSelectedMovie(null);
  };

  return (
    <>
      <div className="pt-24 px-12 text-white min-h-screen bg-black">
        <h2 className="text-2xl font-semibold mb-6">Film Trending Minggu Ini</h2>

        {loading ? (
          <div className="flex justify-center items-center h-60">
            <img
              src={Spinner}
              alt="Loading..."
              className="w-10 h-10 animate-spin"
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.id}
                onClick={() => handleMovieClick(movie)}
                className="relative cursor-pointer"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path || movie.backdrop_path}`}
                  alt={movie.title}
                  className="w-full h-auto object-cover rounded-lg shadow-md hover:scale-105 transition"
                />
              </div>
            ))}
          </div>
        )}

        {selectedMovie && (
          <Popup movie={selectedMovie} onClose={handleClosePopup} />
        )}
      </div>

      <footer className="mt-10">
        <Footer />
      </footer>
    </>
  );
}

export default Film;
