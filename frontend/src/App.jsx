import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import DeliveriesPage from './pages/DeliveriesPage';
import LiveMapPage from './pages/LiveMapPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>Delivery Tracker</h1>
          <div className="nav-links">
            <Link to="/">Deliveries</Link>
            <Link to="/map">Live Map</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<DeliveriesPage />} />
          <Route path="/map" element={<LiveMapPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
