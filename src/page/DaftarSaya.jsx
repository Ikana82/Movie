import React, { useEffect, useState } from "react";

const DaftarSaya = () => {
  const [myList, setMyList] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myList")) || [];
    setMyList(stored);
  }, []);

  const removeFromList = (id) => {
    const updated = myList.filter((item) => item.id !== id);
    localStorage.setItem("myList", JSON.stringify(updated));
    setMyList(updated);
  };

  const filteredList = myList.filter((movie) =>
    movie.title?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-black min-h-screen w-full text-white overflow-x-hidden pl-6">
      <div className="max-w-screen-xl mx-auto px-10 md:px-8 pt-24">
        {/* Movie List */}
        {filteredList.length === 0 ? (
          <p className="text-center text-gray-400">
            Tidak ada film dalam daftar.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {filteredList.map((movie) => (
              <div
                key={movie.id}
                className="bg-gray-900 rounded shadow-md relative hover:scale-105 transition"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-48 object-cover rounded-t"
                />
                <div className="p-3">
                  <h2 className="text-sm font-semibold">{movie.title}</h2>
                </div>
                <button
                  onClick={() => removeFromList(movie.id)}
                  className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-xs px-2 py-1 rounded"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DaftarSaya;
