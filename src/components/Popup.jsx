import React, { useEffect, useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faCheck } from "@fortawesome/free-solid-svg-icons";

const Popup = ({ movie, onClose }) => {
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myList")) || [];
    const exist = stored.find((m) => m.id === movie.id);
    setIsAdded(!!exist);
  }, [movie]);

  const handleAddToList = () => {
    const stored = JSON.parse(localStorage.getItem("myList")) || [];
    const isExist = stored.find((m) => m.id === movie.id);
    if (!isExist) {
      const updatedList = [...stored, movie];
      localStorage.setItem("myList", JSON.stringify(updatedList));
      
      // 🔔 Memberi tahu bahwa list diperbarui
      window.dispatchEvent(new Event("myListUpdated"));

      setIsAdded(true);
      alert(`${movie.title || movie.name} berhasil ditambahkan ke daftar saya.`);
    } else {
      alert(`${movie.title || movie.name} sudah ada di daftar.`);
    }
  };

  if (!movie) return null;

  const {
    backdrop_path,
    title,
    name,
    release_date,
    first_air_date,
    overview,
  } = movie;

  return (
    <div className="fixed inset-0 z-[9999] bg-black/80 flex items-center justify-center">
      <div className="relative max-w-xl w-full bg-neutral-900 rounded-md shadow-lg overflow-hidden">
        {/* Tombol Close */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 mt-2 mr-2 bg-black/70 text-white text-xl w-8 h-8 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition z-10"
        >
          ×
        </button>

        {/* Banner */}
        <div
          className="w-full h-60 bg-cover bg-center relative"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        </div>

        {/* Konten */}
        <div className="p-5">
          <h2 className="text-2xl font-bold mb-2">{title || name}</h2>
          <div className="flex flex-wrap gap-2 text-sm text-white mb-3">
            <span className="bg-gray-700 px-2 py-1 rounded">
              {(release_date || first_air_date)?.split("-")[0] || "N/A"}
            </span>
            <span className="bg-gray-700 px-2 py-1 rounded">13+</span>
            <span className="bg-gray-700 px-2 py-1 rounded">Drama</span>
          </div>
          <p className="text-sm text-gray-300 mb-5">{overview}</p>

          {/* Tombol Tambah */}
          <button
            onClick={handleAddToList}
            disabled={isAdded}
            className={`flex items-center gap-2 px-4 py-2 rounded font-semibold transition ${
              isAdded
                ? 'bg-green-600 text-white cursor-default'
                : 'bg-red-600 hover:bg-red-700 text-white'
            }`}
          >
            <FontAwesomeIcon icon={isAdded ? faCheck : faPlus} />
            {isAdded ? "Sudah Ditambahkan" : "Tambah ke Daftar"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popup;
