import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navhome from './components/Navhome';
import Nav from './components/Nav';
import Search from './page/Search'; // pastikan path ini benar

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navhome />} />
        <Route path="/nav" element={<Nav />} />
        <Route path="/search" element={<Search />} /> {/* ✅ Tambahkan ini */}
      </Routes>
    </Router>
  );
}

export default App;
