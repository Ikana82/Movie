import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navhome from './components/Navhome';
import Nav from './components/Nav';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navhome />} />
        <Route path="/nav" element={<Nav />} />
      </Routes>
    </Router>
  );
}

export default App;
