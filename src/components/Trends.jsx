import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import TubeSpinner from "../assets/tube-spinner.svg";

function Trends() {
  const [movies, setMovie] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get(
          "https://api.themoviedb.org/3/discover/movie?api_key=3206b92ccc150b192d4cee5e0ac3cd9e"
        );
        await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulasi loading
        setMovie(response.data.results.slice(0, 20));
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const handlePrev = () => page > 0 && setPage(page - 1);
  const handleNext = () => {
    const totalPages = Math.ceil(movies.length / 4);
    if (page < totalPages - 1) setPage(page + 1);
  };

  return (
    <>
      <div className="relative w-full px-4 sm:px-6 lg:px-21 py-10 mx-auto bg-black text-white">
        <h2 className="font-bold text-2xl py-6">Trending Now</h2>

        {loading ? (
          <div className="w-full flex justify-center items-center py-10">
            <img
              src={TubeSpinner}
              alt="Loading..."
              className="w-12 h-12 animate-spin"
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {/* Tombol Sebelumnya */}
            <NavButton onClick={handlePrev} hidden={page === 0} label="❮" />

            {/* Carousel Item */}
            <div className="overflow-hidden w-full pl-2 z-20">
              <div
                ref={containerRef}
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${page * 930}px)`,
                }}
              >
                {movies.map((movie, index) => (
                  <div
                    key={movie.id}
                    className="relative w-[200px] mr-10 flex-shrink-0 group transition duration-300 transform hover:scale-110 hover:z-10"
                  >
                    {/* Angka di kiri bawah */}
                    <span className="absolute bottom-2 -left-2 z-20 text-8xl font-extrabold text-stroke-white drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      {index + 1}
                    </span>

                    {/* Poster */}
                    <img
                      src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full rounded-xl shadow-md transition duration-300 group-hover:shadow-xl"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Tombol Selanjutnya */}
            <NavButton
              onClick={handleNext}
              hidden={page >= Math.ceil(movies.length / 4) - 1}
              label="❯"
            />
          </div>
        )}
      </div>
    </>
  );
}

// 🔹 Komponen Tombol Navigasi
const NavButton = ({ onClick, hidden, label }) => (
  <div className="w-2 md:w-8 flex justify-center items-center ml-2">
    <button
      onClick={onClick}
      className={`h-28 w-full text-xl rounded-md transition duration-300 ease-in-out ${
        hidden
          ? "opacity-0 pointer-events-none"
          : "bg-white/10 hover:bg-white/20 text-white"
      }`}
    >
      {label}
    </button>
  </div>
);

export default Trends;
