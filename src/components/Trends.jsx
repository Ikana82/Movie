import React, { useEffect, useRef, useState } from "react";
import TubeSpinner from "../assets/tube-spinner.svg";

function Trends() {
  const [movies, setMovie] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const containerRef = useRef(null);

  const itemsPerPage = 4;
  const itemWidth = 230; // 200 + 30 margin
  const containerWidth = itemWidth * itemsPerPage;

  useEffect(() => {
    async function fetchMovies() {
      try {
        const response = await fetch(
          "https://api.themoviedb.org/3/discover/movie?api_key=3206b92ccc150b192d4cee5e0ac3cd9e"
        );
        await new Promise(resolve => setTimeout(resolve, 2000));
        const result = await response.json();
        setMovie(result.results.slice(0, 12));
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  const totalPages = Math.ceil(movies.length / itemsPerPage);

  const handleNext = () => {
    if (page < totalPages - 1) setPage(prev => prev + 1);
  };

  const handlePrev = () => {
    if (page > 0) setPage(prev => prev - 1);
  };

  return (
    <div className="relative w-full px-4 md:px-16 pb-12 bg-black text-white overflow-hidden">
      <div className="font-bold text-2xl py-6">Trending Now</div>

      {loading ? (
      <div className="w-full flex justify-center items-center py-10">
        <img src={TubeSpinner} alt="Loading..." className="w-12 h-12 animate-spin" />
      </div>
      ) : (
        <div className="flex items-center gap-4">
          {/* Tombol Prev */}
          <div className="w-2 md:w-8 flex justify-center items-center">
            <button
              onClick={handlePrev}
              className={`h-28 w-full text-xl rounded-md transition duration-300 ease-in-out
                ${page === 0 ? "opacity-0 pointer-events-none" : "bg-white/10 hover:bg-white/20 text-white"}`}
            >
              ❮
            </button>
          </div>

          {/* Carousel Container */}
          <div className="overflow-hidden w-full px-4">
            <div
              ref={containerRef}
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${page * containerWidth}px)`,
                width: `${movies.length * itemWidth}px`,
              }}
            >
              {movies.map((movie, idx) => (
                <div
                  key={movie.id}
                  className="relative group transition-all duration-300 transform hover:scale-105 hover:z-10"
                  style={{
                    width: "200px",
                    marginRight: "40px",
                    flexShrink: 0,
                    transformOrigin: "center",
                  }}
                >
                  {/* Index - kiri bawah */}
                  <span className="absolute bottom-2 -left-4 z-20 text-8xl font-extrabold text-stroke-white drop-shadow-md">
                    {idx + 1}
                  </span>

                  {/* Poster */}
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                    className="rounded-md w-full h-auto object-cover shadow-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Tombol Next */}
          <div className="w-2 md:w-8 flex justify-center items-center">
            <button
              onClick={handleNext}
              className={`h-28 w-full text-xl rounded-md transition duration-300 ease-in-out
                ${page >= totalPages - 1 ? "opacity-0 pointer-events-none" : "bg-white/10 hover:bg-white/20 text-white"}`}
            >
              ❯
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Trends;
