import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Popup from "./Popup.jsx";
import Spinner from "../assets/tube-spinner.svg";

function KoreaDrama() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const scrollRef = useRef(null);
  const [showPrev, setShowPrev] = useState(false);
  const [showNext, setShowNext] = useState(false);

  const url =
    "https://api.themoviedb.org/3/discover/tv?include_adult=false&include_null_first_air_dates=false&language=en-US&page=1&sort_by=popularity.desc&with_original_language=ko&first_air_date.gte=2025-01-01";

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjA2YjkyY2NjMTUwYjE5MmQ0Y2VlNWUwYWMzY2Q5ZSIsIm5iZiI6MTc1MDU3MjA3Mi44ODMwMDAxLCJzdWIiOiI2ODU3OWMyODk5YWY0NzZkNDgzOThjYmQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.A9nMN6Y4t9WxolFGi_fb8GAP2YI7GJfq8HVH-GS9UUY",
    },
  };

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const start = Date.now();
        const res = await axios.get(url, options);
        setMovies(res.data.results.slice(0, 10));

        const elapsed = Date.now() - start;
        const delay = Math.max(2000 - elapsed, 0);
        setTimeout(() => {
          setLoading(false);
        }, delay);
      } catch (error) {
        console.error("Gagal mengambil acara TV Korea:", error);
        setLoading(false);
      }
    };
    fetchMovies();
  }, []);

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (!container) return;
    setShowPrev(container.scrollLeft > 0);
    setShowNext(container.scrollLeft + container.clientWidth < container.scrollWidth);
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.addEventListener("scroll", updateScrollButtons);
    updateScrollButtons();
    return () => container.removeEventListener("scroll", updateScrollButtons);
  }, [movies]);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleClosePopup = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="pt-6 space-y-8 text-white z-10 relative">
      <div className="space-y-3 group relative">
        <h2 className="text-xl font-semibold pl-12">Drama Korea Populer</h2>

        {/* Tombol Scroll Kiri */}
        {showPrev && (
          <button
            onClick={scrollLeft}
            className="absolute left-0 top-[36px] z-10 px-2 bg-gradient-to-r from-black/70 to-transparent h-60 flex items-center"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* Slider Poster */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-3 pl-12 pr-4 scrollbar-hide"
        >
          {loading ? (
            <div className="w-full flex justify-center items-center h-60">
              <img src={Spinner} alt="Loading..." className="w-12 h-12 animate-spin" />
            </div>
          ) : (
            movies.map((movie, index) => (
              <div
                key={movie.id}
                onClick={() => handleMovieClick(movie)}
                className="relative flex-shrink-0 w-40 h-60 rounded overflow-hidden cursor-pointer"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.name || movie.title}
                  className="w-full h-full object-cover"
                />
                {index === 0 && (
                  <>
                    <div className="absolute top-1 left-1 w-6 h-6 bg-red-600 text-sm font-bold flex items-center justify-center rounded">N</div>
                    <div className="absolute bottom-1 left-1 bg-white text-black text-[10px] font-bold px-1 py-0.5 rounded">Tonton Sekarang</div>
                    <div className="absolute bottom-1 right-1 bg-red-600 text-white text-[10px] font-bold px-1 py-0.5 rounded">Baru</div>
                  </>
                )}
                {index === 1 && (
                  <div className="absolute top-1 right-1 bg-red-600 text-white text-[8px] font-bold px-1 rounded text-center">
                    TOP<br /><span className="text-xs">10</span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Tombol Scroll Kanan */}
        {showNext && (
          <button
            onClick={scrollRight}
            className="absolute right-0 top-[36px] z-20 px-2 bg-gradient-to-l from-black/70 to-transparent h-60 flex items-center"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Popup Detail */}
      {selectedMovie && <Popup movie={selectedMovie} onClose={handleClosePopup} />}
    </div>
  );
}

export default KoreaDrama;
