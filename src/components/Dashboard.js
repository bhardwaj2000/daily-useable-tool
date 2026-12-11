import React from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import TOOLS from '../utils/toolsData';
import ToolCard from './ToolCard';

const Dashboard = ({ searchQuery, showFavorites, onToolSelect }) => {
  const [favorites, setFavorites] = useLocalStorage('notpad-favorites', []);

  const toggleFavorite = (toolId, e) => {
    e.stopPropagation();
    setFavorites((prev) =>
      prev.includes(toolId)
        ? prev.filter((id) => id !== toolId)
        : [...prev, toolId]
    );
  };

  const filteredTools = TOOLS.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFavorites = showFavorites ? favorites.includes(tool.id) : true;
    return matchesSearch && matchesFavorites;
  });

  return (
    <main className="main-content">
      <div className="tools-header">
        <h1>🛠️ All Tools</h1>
        <p>Boost your productivity with these essential utilities</p>
      </div>

      {filteredTools.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
          <p style={{ fontSize: '1.2rem' }}>No tools found</p>
          <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
            {showFavorites
              ? 'You haven\'t added any favorites yet. Click the heart on any tool card to add it.'
              : 'Try adjusting your search terms'}
          </p>
        </div>
      ) : (
        <div className="tools-grid">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              isFavorite={favorites.includes(tool.id)}
              onToggleFavorite={toggleFavorite}
              onClick={() => onToolSelect(tool.id)}
            />
          ))}
        </div>
      )}
    </main>
  );
};

export default Dashboard;
