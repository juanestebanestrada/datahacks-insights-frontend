import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { MatchProvider } from './context/MatchContext';
import Dashboard   from './pages/Dashboard';
import PlayerStats from './pages/PlayerStats';

function App() {
  return (
    <MatchProvider>
      <BrowserRouter>
        <nav className="navbar">
          <span className="navbar__brand">⚽ DataHacks Insights</span>
          <ul className="navbar__links">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/stats">Estadísticas</Link></li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/"      element={<Dashboard />}   />
            <Route path="/stats" element={<PlayerStats />} />
          </Routes>
        </main>
      </BrowserRouter>
    </MatchProvider>
  );
}

export default App;
