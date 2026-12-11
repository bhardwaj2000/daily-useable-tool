import React from 'react';

const ToolCard = ({ tool, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div className="tool-card" onClick={onClick} role="button" tabIndex={0}>
      <div className="tool-card-header">
        <div className="tool-icon">{tool.icon}</div>
        <button
          className={`favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => onToggleFavorite(tool.id, e)}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
    </div>
  );
};

export default ToolCard;
