import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { MatchContext } from '../context/MatchContext';

function PlayerStats() {
  const [stats, setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const { activeMatchId }   = useContext(MatchContext);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://api.datahacks.local/v1/metrics/match/${activeMatchId ?? 'demo'}`
        );
        setStats(response.data);
      } catch {
        // Datos de muestra cuando el backend no está disponible
        setStats({
          matchId:    activeMatchId ?? 'demo-001',
          possession: { home: 58, away: 42 },
          shots:      { home: 14, away: 9  },
          passes:     { home: 412, away: 287 },
        });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [activeMatchId]);

  if (loading) return <p className="dashboard__loading">Cargando estadísticas…</p>;

  return (
    <div className="player-stats">
      <h2>Estadísticas del Partido — {stats?.matchId}</h2>

      <table className="stats-table">
        <thead>
          <tr>
            <th>Métrica</th>
            <th>Local</th>
            <th>Visitante</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Posesión (%)</td>
            <td>{stats?.possession.home}</td>
            <td>{stats?.possession.away}</td>
          </tr>
          <tr>
            <td>Disparos</td>
            <td>{stats?.shots.home}</td>
            <td>{stats?.shots.away}</td>
          </tr>
          <tr>
            <td>Pases</td>
            <td>{stats?.passes.home}</td>
            <td>{stats?.passes.away}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default PlayerStats;
