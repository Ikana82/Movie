import React, { useEffect, useState } from "react";
import axios from "axios";
import Popup from "../components/Popup.jsx";
import Footer from "../components/Footer.jsx";
import Spinner from "../assets/tube-spinner.svg"; // ✅ Import spinner

function AcaraTV() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedShow, setSelectedShow] = useState(null);

  const url =
    "https://api.themoviedb.org/3/discover/tv?first_air_date.gte=2025-06-01&first_air_date.lte=2025-06-30&include_adult=false&include_null_first_air_dates=false&language=en-US&page=1&sort_by=popularity.desc";

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzMjA2YjkyY2NjMTUwYjE5MmQ0Y2VlNWUwYWMzY2Q5ZSIsIm5iZiI6MTc1MDU3MjA3Mi44ODMwMDAxLCJzdWIiOiI2ODU3OWMyODk5YWY0NzZkNDgzOThjYmQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.A9nMN6Y4t9WxolFGi_fb8GAP2YI7GJfq8HVH-GS9UUY",
    },
  };

  useEffect(() => {
    const fetchTV = async () => {
      try {
        const res = await axios.get(url, options);
        // ⏳ Tambahkan delay 2 detik sebelum tampil
        setTimeout(() => {
          setShows(res.data.results.slice(0, 20));
          setLoading(false);
        }, 2000);
      } catch (error) {
        console.error("Gagal mengambil acara TV:", error);
        setLoading(false);
      }
    };
    fetchTV();
  }, []);

  const handleShowClick = (show) => {
    setSelectedShow(show);
  };

  const handleClosePopup = () => {
    setSelectedShow(null);
  };

  return (
    <>
      <div className="pt-24 px-12 text-white min-h-screen bg-black">
        <h2 className="text-2xl font-semibold mb-6">Acara TV Populer Bulan Ini</h2>

        {loading ? (
          <div className="flex justify-center items-center h-60">
            <img src={Spinner} alt="Loading..." className="w-10 h-10 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {shows.map((show, index) => (
              <div
                key={show.id}
                onClick={() => handleShowClick(show)}
                className="relative cursor-pointer"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w500${show.poster_path || show.backdrop_path}`}
                  alt={show.name}
                  className="w-full h-auto object-cover rounded-lg shadow-md hover:scale-105 transition"
                />
                {index === 0 && (
                  <div className="absolute top-1 left-1 w-6 h-6 bg-red-600 text-sm font-bold flex items-center justify-center rounded">N</div>
                )}
                {index === 1 && (
                  <div className="absolute top-1 right-1 bg-red-600 text-white text-[8px] font-bold px-1 rounded text-center">
                    TOP<br /><span className="text-xs">10</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {selectedShow && <Popup movie={selectedShow} onClose={handleClosePopup} />}
      </div>

      <footer className="mt-10">
        <Footer />
      </footer>
    </>
  );
}

export default AcaraTV;
