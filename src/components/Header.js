import React from 'react';
import useTheme from '../hooks/useTheme';

const Header = ({
  searchQuery,
  onSearchChange,
  showFavorites,
  onToggleFavorites,
  onLogoClick
}) => {
  const { theme, resolvedTheme, toggleTheme, themeLabels } = useTheme();

  const getThemeIcon = () => {
    switch (resolvedTheme) {
      case 'light': return '☀️';
      case 'dark': return '🌙';
      default: return '💻';
    }
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={onLogoClick} role="button" tabIndex={0}>
        <span>🛠️</span>
        <span>NotPad</span>
      </div>

      <div className="nav-actions">
        <input
          type="text"
          className="search-input"
          placeholder="Search tools..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tools"
        />

        <button
          className={`favorites-toggle ${showFavorites ? 'active' : ''}`}
          onClick={onToggleFavorites}
          title="Toggle favorites"
        >
          ❤️ {showFavorites ? 'Favorites' : 'All'}
        </button>

        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={`Current: ${themeLabels[theme]}`}
        >
          {getThemeIcon()} {themeLabels[theme]}
        </button>
      </div>
    </nav>
  );
};

export default Header;
