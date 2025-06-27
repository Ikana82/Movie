import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import Popup from "./Popup.jsx"; 

function Acara() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedShow, setSelectedShow] = useState(null); 
  const scrollRef = useRef(null);

  useEffect(() => {
    const fetchTrendingTV = async () => {
      try {
        const res = await axios.get(
          "https://api.themoviedb.org/3/trending/tv/week?language=en-US",
          {
            headers: {
              accept: "application/json",
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjA2YjkyY2NjMTUwYjE5MmQ0Y2VlNWUwYWMzY2Q5ZSIsIm5iZiI6MTc1MDU3MjA3Mi44ODMwMDAxLCJzdWIiOiI2ODU3OWMyODk5YWY0NzZkNDgzOThjYmQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.A9nMN6Y4t9WxolFGi_fb8GAP2YI7GJfq8HVH-GS9UUY",
            },
          }
        );
        setShows(res.data.results.slice(0, 10));
      } catch (error) {
        console.error("Gagal mengambil acara trending:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingTV();
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
  };

  const handleShowClick = (show) => {
    setSelectedShow(show);
  };

  const handleClosePopup = () => {
    setSelectedShow(null);
  };

  return (
    <div className="pt-6 space-y-8 text-white z-30 relative">
      <div className="space-y-3 group relative">
        <h2 className="text-xl font-semibold pl-12">Acara TV Trending Minggu Ini</h2>

        {/* Tombol Prev */}
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-[36px] z-20 hidden group-hover:flex items-center px-2 bg-gradient-to-r from-black/70 to-transparent h-28 pointer-events-auto"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Scrollable container */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-2 scrollbar-hide pr-0"
        >
          {loading ? (
            <div className="w-full flex justify-center items-center h-28">Loading...</div>
          ) : (
            shows.map((show, index) => (
              <div
                key={show.id}
                onClick={() => handleShowClick(show)} // buka popup saat diklik
                className="relative flex-shrink-0 w-60 h-32 rounded overflow-hidden cursor-pointer"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${show.backdrop_path || show.poster_path}`}
                  alt={show.name}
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

        {/* Tombol Next */}
        <button
          onClick={scrollRight}
          className="absolute right-0 top-[36px] z-20 hidden group-hover:flex items-center px-2 bg-gradient-to-l from-black/70 to-transparent h-28 pointer-events-auto"
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Popup tampil jika ada selectedShow */}
      {selectedShow && <Popup movie={selectedShow} onClose={handleClosePopup} />}
    </div>
  );
}

export default Acara;
