import React from 'react';
import { 
  Sparkles, 
  PenSquare, 
  BookOpen, 
  Bookmark, 
  LayoutDashboard, 
  Sun, 
  Moon, 
  Search 
} from 'lucide-react';

export default function Navbar({ 
  currentTab, 
  setCurrentTab, 
  theme, 
  toggleTheme, 
  searchQuery, 
  setSearchQuery,
  bookmarksCount
}) {
  return (
    <header className="navbar-header">
      <div className="navbar-inner">
        {/* Brand Logo */}
        <div className="brand-logo" onClick={() => setCurrentTab('home')}>
          <div className="brand-icon">
            <Sparkles size={20} />
          </div>
          <span>Lumina<span className="text-gradient">Blog</span></span>
        </div>

        {/* Quick Nav Links */}
        <nav className="nav-links">
          <button 
            className={`nav-link ${currentTab === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentTab('home')}
          >
            <BookOpen size={17} />
            <span>Explore</span>
          </button>

          <button 
            className={`nav-link ${currentTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentTab('dashboard')}
          >
            <LayoutDashboard size={17} />
            <span>Dashboard</span>
          </button>

          <button 
            className={`nav-link ${currentTab === 'bookmarks' ? 'active' : ''}`}
            onClick={() => setCurrentTab('bookmarks')}
          >
            <Bookmark size={17} />
            <span>Saved</span>
            {bookmarksCount > 0 && (
              <span className="tag-badge" style={{ padding: '2px 6px', fontSize: '0.7rem' }}>
                {bookmarksCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Actions */}
        <div className="nav-actions">
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button 
            className="btn btn-primary"
            onClick={() => setCurrentTab('editor')}
          >
            <PenSquare size={17} />
            <span>Write Article</span>
          </button>
        </div>
      </div>
    </header>
  );
}
