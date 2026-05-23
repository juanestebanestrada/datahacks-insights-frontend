import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { MatchContext } from '../context/MatchContext';
import PlayerCard from '../components/PlayerCard';

function Dashboard() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { activeMatchId } = useContext(MatchContext);

  useEffect(() => {
    // Simulación de petición HTTP con Axios usando una API deportiva ficticia
    const fetchMetrics = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get('https://api.datahacks.local/v1/metrics/players');
        setPlayers(response.data);
      } catch (err) {
        console.error('Error al conectar con el backend (Swagger REST):', err);
        // Datos de muestra para visualización sin backend activo
        setPlayers([
          { id: 1, name: 'Carlos Valderrama', position: 'MF', xG: 0.42 },
          { id: 2, name: 'Falcao García',     position: 'FW', xG: 1.87 },
          { id: 3, name: 'James Rodríguez',   position: 'MF', xG: 0.93 },
          { id: 4, name: 'Óscar Córdoba',     position: 'GK', xG: 0.05 },
        ]);
        setError('Backend no disponible — mostrando datos de muestra.');
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, [activeMatchId]);

  return (
    <div className="dashboard">
      <h2>Panel de Analítica — DataHacks Insights</h2>

      {error && <p className="dashboard__notice">{error}</p>}

      {loading ? (
        <p className="dashboard__loading">Cargando métricas…</p>
      ) : (
        <div className="player-grid">
          {players.map(player => (
            <PlayerCard
              key={player.id}
              name={player.name}
              position={player.position}
              xG={player.xG}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
