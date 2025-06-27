import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Popup from './components/Popup';
import Navbar from './components/Navbar';
import Navhome from './page/Home';
import Nav from './components/Nav';
import DaftarSaya from './page/DaftarSaya';
import Search from './page/Search';
import AcaraTV from './page/AcaraTV';
import Film from './page/Film';

// Komponen wrapper untuk akses location di dalam Router
function AppContent() {
  const location = useLocation();

  // Tambahkan path yang tidak ingin tampilkan navbar
  const hideNavbarOn = ['/nav'];

  const shouldShowNavbar = !hideNavbarOn.includes(location.pathname);

  useEffect(() => {
    // Scroll ke atas setiap pindah halaman (opsional)
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <div className="bg-black">
        {shouldShowNavbar && <Navbar />}
        <Routes>
          <Route path="/" element={<Navhome />} />
          <Route path="/nav" element={<Nav />} />
          <Route path="/search" element={<Search />} />
          <Route path="/daftarsaya" element={<DaftarSaya />} />
          <Route path="/acaratv" element={<AcaraTV />} />
          <Route path="/film" element={<Film />} />
        </Routes>
      </div>
      
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
