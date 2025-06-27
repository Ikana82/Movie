import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";

const DaftarSaya = () => {
  const [myList, setMyList] = useState([]);
  const [search, setSearch] = useState("");

  // Fungsi untuk ambil data dari localStorage
  const fetchList = () => {
    const stored = JSON.parse(localStorage.getItem("myList")) || [];
    setMyList(stored);
  };

  // Ambil data saat komponen pertama kali mount + setup event listener
  useEffect(() => {
    fetchList();

    // Listener: saat event custom dikirim (dari popup)
    const handleListUpdate = () => fetchList();
    window.addEventListener("myListUpdated", handleListUpdate);

    // Listener: jika localStorage berubah dari tab lain (optional)
    const handleStorageChange = (e) => {
      if (e.key === "myList") fetchList();
    };
    window.addEventListener("storage", handleStorageChange);

    // Cleanup
    return () => {
      window.removeEventListener("myListUpdated", handleListUpdate);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Hapus item dari daftar
  const removeFromList = (id) => {
    const updated = myList.filter((item) => item.id !== id);
    localStorage.setItem("myList", JSON.stringify(updated));
    setMyList(updated);
  };

  // Filter berdasarkan search
  const filteredList = myList.filter((movie) =>
    (movie.title || movie.name || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="bg-black min-h-screen w-full text-white overflow-x-hidden pt-24 px-6">
      <div className="max-w-screen-xl mx-auto pl-7">
        {/* Search */}
       

        {/* Daftar Film */}
        {filteredList.length === 0 ? (
          <p className="text-center text-gray-400">Tidak ada film dalam daftar.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filteredList.map((movie) => (
              <div
                key={movie.id}
                className="bg-gray-900 rounded shadow-md relative hover:scale-105 transition"
              >
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title || movie.name}
                  className="w-full h-48 object-cover rounded-t"
                />
                <div className="p-3">
                  <h2 className="text-sm font-semibold">{movie.title || movie.name}</h2>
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

      <footer className="mt-10">
        <Footer />
      </footer>
        

    </>
    
  );
};

export default DaftarSaya;
