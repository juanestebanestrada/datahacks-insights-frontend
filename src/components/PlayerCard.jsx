import React from 'react';

function PlayerCard({ name, position, xG }) {
  return (
    <div className="player-card">
      <div className="player-card__header">
        <span className="player-card__position">{position}</span>
      </div>
      <div className="player-card__body">
        <h3 className="player-card__name">{name}</h3>
        <div className="player-card__stats">
          <div className="stat">
            <span className="stat__label">xG</span>
            <span className="stat__value">{xG ?? '—'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayerCard;
