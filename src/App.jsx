import { useState } from 'react';
import './App.css';
import backgroundImage from './assets/sedang.jpg';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {/* Background */}
      <div
        className="relative min-h-screen bg-black text-white bg-center bg-contain bg-cover bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Header */}
        <header className="fixed w-full px-6 md:px-20 py-4 md:py-6 flex justify-between items-center z-10">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
            alt="Netflix Logo"
            className="h-8 md:h-10 object-contain"
          />

          <div className="flex items-center gap-2">
            <select className="bg-zinc-950/70 border border-gray-500 text-white py-2 px-3 rounded-md text-sm">
              <option>English</option>
              <option>Bahasa Indonesia</option>
            </select>
            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white text-sm font-semibold">
              Sign In
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-3xl mx-auto flex w-full flex-col justify-center items-center text-center px-4 min-h-screen">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Unlimited movies, TV shows, and more
          </h1>
          <p className="text-base md:text-2xl mb-4 font-medium">
            Starts at IDR 54,000. Cancel anytime.
          </p>
          <p className="text-sm md:text-lg mb-6 max-w-2xl">
            Ready to watch? Enter your email to create or restart your membership.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="w-full max-w-xl flex flex-col sm:flex-row gap-3"
          >
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-4 py-3 rounded bg-zinc-950/50 text-white placeholder-gray-400 border border-gray-400"
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded text-lg"
            >
              Get Started →
            </button>
          </form>
        </main>


      </div>
    </>
  );
}

export default App;
