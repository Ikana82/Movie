import React from 'react';
import Acara from '../components/Acara';

function Home() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="relative w-full min-h-screen flex items-end justify-start bg-cover bg-center"
        style={{
          backgroundImage: "url('https://image.tmdb.org/t/p/original/pQYHouPsDw32FhDLr7E3jmw0WTk.jpg')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
        <div className="relative z-20 p-8 md:p-16 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">
            THE <br /> PENTHOUSE
          </h1>
          <p className="text-sm md:text-base text-gray-300 mb-6 max-w-md">
            Para penghuni apartemen termegah di Seoul...
          </p>
          <div className="flex items-center gap-4 pb-16">
            <button className="bg-white text-black font-semibold py-2 px-6 rounded flex items-center gap-2">
              Putar
            </button>
            <button className="bg-gray-600 text-white font-semibold py-2 px-6 rounded flex items-center gap-2">
              Selengkapnya
            </button>
          </div>
        </div>
      </section>

      {/* Acara Section */}
      <div className="-mt-16 relative z-30">
        <Acara />
      </div>
    </>
  );
}

export default Home;
