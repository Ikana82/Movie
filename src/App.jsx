
import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* <!-- Header --> */}
      <div className="relative">
      <header className="fixed w-full px-10 py-6 flex mb-2 justify-between items-center bg-black z-10">
        <img src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" alt="Netflix Logo" className="h-10" />
        <div className="flex item gap-2">
          <select className="block bg-black border border-white text-white py-2 px-4 pr-6 rounded-md">
            <option>Bahasa Indonesia</option>
            <option>English</option>
          </select>
        <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white text-sm font-semibold">Masuk</button>
        </div>
      </header>

      {/* Main */}
      <main className="pt-24 md:pt-28 min-h-screen flex flex-col justify-center items-center text-center px-4 z-10 mask-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Film, acara TV tak terbatas, dan banyak lagi</h1>
        <p className="text-lg md:text-2xl mb-4 font-medium">Harga mulai dari Rp54.000. Batalkan kapan pun.</p>
        <p className="text-sm md:text-lg mb-6">Siap menonton? Masukkan email untuk membuat atau memulai lagi keanggotaanmu.</p>
      

      <form className="w-full max-w-xl flex flex-col sm:flex-row gap-3 px-2 sm:px-0">
        <input
          type="email" placeholder="Alamat email"
          className="flex-1 px-4 py-3 rounded text-black placeholder-gray-500 border border-gray-400"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded text-lg"
        >
          Mulai →
        </button>
      </form>
      </main>

      </div>

      {/* Asli Kak Radit */}
{/*       
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 className="underline text-3xl md:text-5xl font-bold mb-4">Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>

      <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  );
}

export default App;
