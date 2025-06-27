import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPlus, faCheck } from "@fortawesome/free-solid-svg-icons";
import Acara from "../components/Acara";
import Footer from "../components/Footer";
import FilmDepan from "../components/FilmDepan";
import KoreaDrama from "../components/KoreaDrama";
import Spinner from "../assets/tube-spinner.svg"; // ✅ Import spinner

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [myList, setMyList] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Tambahkan state loading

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
    const fetchMovies = async () => {
      try {
        const res = await fetch(url, options);
        const data = await res.json();
        // ⏳ Delay 2 detik sebelum tampilkan hasil
        setTimeout(() => {
          setMovies(data.results);
          setSelectedMovie(data.results[0]);
          setLoading(false);
        }, 2000);
      } catch (error) {
        console.error("Failed to fetch movies:", error);
        setLoading(false);
      }
    };

    const stored = JSON.parse(localStorage.getItem("myList")) || [];
    setMyList(stored);

    fetchMovies();
  }, []);

  const handleAddToList = (movie) => {
    const isExist = myList.find((m) => m.id === movie.id);
    if (!isExist) {
      const updatedList = [...myList, movie];
      localStorage.setItem("myList", JSON.stringify(updatedList));
      setMyList(updatedList);
      alert(`${movie.title} ditambahkan ke daftar saya.`);
    } else {
      alert(`${movie.title} sudah ada di daftar.`);
    }
  };

  // ✅ Loading UI
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <img src={Spinner} alt="Loading..." className="w-12 h-12 animate-spin" />
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full min-h-screen flex items-end justify-start bg-cover bg-center text-white"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${
            selectedMovie.backdrop_path || ""
          })`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />

        <div className="relative z-20 p-8 md:p-16 max-w-7xl w-full">
          <div className="flex flex-col md:flex-row gap-8 justify-between items-start">
            {/* LEFT: Deskripsi */}
            <div className="flex-1 max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                {selectedMovie.title || "No Title"}
              </h1>

              <p className="text-gray-300 mt-3 line-clamp-4">
                {selectedMovie.overview || "No description available."}
              </p>

              <div className="flex flex-wrap gap-2 text-sm text-white mt-4">
                <span className="bg-white/20 px-2 py-1 rounded">Drama</span>
                <span className="bg-white/20 px-2 py-1 rounded">Mystery</span>
                <span className="bg-white/20 px-2 py-1 rounded">Thriller</span>
              </div>

              <div className="flex gap-4 mt-6">
                <button className="bg-white text-black font-semibold py-2 px-6 rounded flex items-center gap-2 hover:bg-gray-200 transition">
                  <FontAwesomeIcon icon={faPlay} /> Putar
                </button>
                <button
                  onClick={() => handleAddToList(selectedMovie)}
                  className="bg-white/20 text-white py-2 px-4 rounded hover:bg-white/30 transition text-xl"
                >
                  <FontAwesomeIcon
                    icon={
                      myList.find((m) => m.id === selectedMovie.id)
                        ? faCheck
                        : faPlus
                    }
                  />
                </button>
              </div>
            </div>

            {/* RIGHT: Thumbnail */}
            <div className="hidden md:flex flex-col gap-3 max-h-[450px] overflow-y-auto pr-2">
              {movies.slice(0, 4).map((movie) => (
                <img
                  key={movie.id}
                  src={`https://image.tmdb.org/t/p/w200${
                    movie.poster_path || ""
                  }`}
                  alt={movie.title || "Thumbnail"}
                  onClick={() => setSelectedMovie(movie)}
                  className={`w-28 h-20 object-cover rounded cursor-pointer border-2 ${
                    movie.id === selectedMovie.id
                      ? "border-white"
                      : "border-transparent"
                  } hover:scale-105 transition`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Acara Section */}
      <div className="-mt-16 relative z-20">
        <Acara />
      </div>

      {/* Film Section */}
      <div className="relative z-20 mt-4">
        <FilmDepan />
      </div>

      {/* Korea Drama Section */}
      <div className="relative z-20 mt-4">
        <KoreaDrama />
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
};

export default Home;
