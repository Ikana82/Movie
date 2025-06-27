import React from 'react';

const Popup = ({ movie, onClose }) => {
  if (!movie) return null;

  const {
    backdrop_path,
    title,
    release_date,
    overview,
    genre_ids = [],
  } = movie;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
      <div className="relative max-w-xl w-full bg-neutral-900 rounded-md shadow-lg overflow-hidden">
        {/* Close Button */}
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

        {/* Content */}
        <div className="p-5">
          <h2 className="text-2xl font-bold mb-2">{title}</h2>
          <div className="flex flex-wrap gap-2 text-sm text-white mb-3">
            <span className="bg-gray-700 px-2 py-1 rounded">
              {release_date?.split("-")[0] || "N/A"}
            </span>
            <span className="bg-gray-700 px-2 py-1 rounded">13+</span>
            <span className="bg-gray-700 px-2 py-1 rounded">Movie</span>
            <span className="bg-gray-700 px-2 py-1 rounded">Drama</span>
          </div>
          <p className="text-sm text-gray-300 mb-5">{overview}</p>
          {/* <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded">
            Get Started
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default Popup;
