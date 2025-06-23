import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import TubeSpinner from "../assets/tube-spinner.svg";

function Trends() {
  const [movies, setMovie] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const containerRef = useRef(null);

  const itemsPerPage = 4;
  const totalPages = Math.ceil(movies.length / itemsPerPage);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await axios.get(
          "https://api.themoviedb.org/3/discover/movie?api_key=3206b92ccc150b192d4cee5e0ac3cd9e"
        );
        await new Promise((r) => setTimeout(r, 2000)); // simulasi loading
        setMovie(res.data.results.slice(0, 20));
      } catch (err) {
        console.error("Gagal mengambil film:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const handlePrev = () => page > 0 && setPage(page - 1);
  const handleNext = () => page < totalPages - 1 && setPage(page + 1);

  return (
  <> 
    <div className="relative w-full px-4 sm:px-6 lg:px-20 py-6 text-white overflow-hidden">
      {/* Gradasi latar belakang dari transparan ke hitam */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-black" />

      {/* Konten utama */}
      <div className="relative z-10">
        <h2 className="font-bold text-xl md:text-2xl mb-4">Trending Now</h2>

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
            <NavButton onClick={handlePrev} hidden={page === 0} label="❮" />
            <div className="overflow-hidden w-full pl-2">
              <div
                ref={containerRef}
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${page * 930}px)` }}
              >
                {movies.map((movie, index) => (
                  <div
                    key={movie.id}
                    className="relative w-[200px] mr-10 flex-shrink-0 group transition duration-300 transform hover:scale-110 hover:z-10"
                  >
                    <span className="absolute bottom-2 -left-2 z-20 text-8xl font-extrabold text-stroke-white drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      {index + 1}
                    </span>
                    <img
                      src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                      alt={movie.title}
                      className="w-full rounded-xl shadow-md transition duration-300 group-hover:shadow-xl"
                    />
                  </div>
                ))}
              </div>
            </div>
            <NavButton
              onClick={handleNext}
              hidden={page >= totalPages - 1}
              label="❯"
            />
          </div>
        )}
      </div>
    </div>
  </> 
  );
}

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
