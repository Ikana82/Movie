import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* Header */}
      <div className="relative bg-black min-h-screen text-white">
        <header className="fixed w-full px-4 sm:px-8 md:px-24 py-5 flex justify-between items-center bg-black z-10">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" alt="Netflix Logo"
            className="h-8 sm:h-10"
          />
          <div className="flex items-center gap-2">
            <select className="bg-black border border-white text-white py-1 sm:py-2 px-2 sm:px-4 rounded-md text-xs sm:text-sm">
              <option>Bahasa Indonesia</option>
              <option>English</option>
            </select>
            <button className="bg-red-600 hover:bg-red-700 px-3 sm:px-4 py-1 sm:py-2 rounded text-white text-xs sm:text-sm font-semibold">
              Masuk
            </button>
          </div>
        </header>

        {/* Main */}
        <main className="pt-24 md:pt-32 pb-20 flex flex-col justify-center items-center text-center px-4 sm:px-8 z-10">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 leading-tight">
            Film, acara TV tak terbatas, dan banyak lagi
          </h1>
          <p className="text-base sm:text-lg md:text-2xl mb-4 font-medium">
            Harga mulai dari Rp54.000. Batalkan kapan pun.
          </p>
          <p className="text-sm md:text-lg mb-6">
            Siap menonton? Masukkan email untuk membuat atau memulai lagi keanggotaanmu.
          </p>

          <form className="w-full max-w-xl flex flex-col sm:flex-row gap-3 px-2 sm:px-0">
            <input
              type="email"
              placeholder="Alamat email"
              className="flex-1 px-4 py-3 rounded text-black placeholder-gray-500 border border-gray-400 text-sm"
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded text-sm sm:text-base"
            >
              Mulai →
            </button>
          </form>
        </main>
      </div>
    </>
  );
}

export default App;
