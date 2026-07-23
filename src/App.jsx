import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ArticleList from './components/ArticleList';
import ArticleReader from './components/ArticleReader';
import ArticleEditor from './components/ArticleEditor';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';
import { 
  getStoredArticles, 
  saveArticlesToStorage, 
  getStoredBookmarks, 
  toggleBookmarkInStorage, 
  getStoredTheme, 
  setStoredTheme 
} from './utils/storage';
import './App.css';

export default function App() {
  const [articles, setArticles] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [theme, setTheme] = useState('dark');
  const [currentTab, setCurrentTab] = useState('home'); // home | reader | editor | dashboard | bookmarks
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const [editingArticle, setEditingArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load initial data on mount
  useEffect(() => {
    const loadedArticles = getStoredArticles();
    setArticles(loadedArticles);

    const loadedBookmarks = getStoredBookmarks();
    setBookmarks(loadedBookmarks);

    const loadedTheme = getStoredTheme();
    setTheme(loadedTheme);
    document.documentElement.setAttribute('data-theme', loadedTheme);
  }, []);

  // Save articles to localStorage whenever they change
  const handleArticlesChange = (newArticles) => {
    setArticles(newArticles);
    saveArticlesToStorage(newArticles);
  };

  // Toggle Dark/Light Theme
  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    setStoredTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  // Toggle Bookmark
  const handleToggleBookmark = (articleId) => {
    const updated = toggleBookmarkInStorage(articleId);
    setBookmarks(updated);
  };

  // Select article to read
  const handleSelectArticle = (articleId) => {
    setSelectedArticleId(articleId);
    setCurrentTab('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Create or Update Article
  const handleSaveArticle = (articleData) => {
    const exists = articles.some(a => a.id === articleData.id);
    let updated;
    if (exists) {
      updated = articles.map(a => a.id === articleData.id ? articleData : a);
    } else {
      updated = [articleData, ...articles];
    }

    handleArticlesChange(updated);
    setEditingArticle(null);
    setSelectedArticleId(articleData.id);
    setCurrentTab('reader');
  };

  // Delete Article
  const handleDeleteArticle = (articleId) => {
    const updated = articles.filter(a => a.id !== articleId);
    handleArticlesChange(updated);
    if (selectedArticleId === articleId) {
      setCurrentTab('home');
    }
  };

  // Add Clap
  const handleClapArticle = (articleId) => {
    const updated = articles.map(a => {
      if (a.id === articleId) {
        return { ...a, claps: (a.claps || 0) + 1 };
      }
      return a;
    });
    handleArticlesChange(updated);
  };

  // Add Comment
  const handleAddComment = (articleId, comment) => {
    const updated = articles.map(a => {
      if (a.id === articleId) {
        const comments = a.comments ? [comment, ...a.comments] : [comment];
        return { ...a, comments };
      }
      return a;
    });
    handleArticlesChange(updated);
  };

  // Featured article for Hero Section
  const featuredArticle = articles.find(a => a.isFeatured && !a.isDraft) || articles.find(a => !a.isDraft);

  // Bookmarked articles list
  const bookmarkedArticles = articles.filter(a => bookmarks.includes(a.id));

  // Current reading article object
  const activeReadingArticle = articles.find(a => a.id === selectedArticleId);

  return (
    <div className="app-container">
      {/* Header Navigation */}
      <Navbar 
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          if (tab === 'editor') setEditingArticle(null);
          setCurrentTab(tab);
        }}
        theme={theme}
        toggleTheme={toggleTheme}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        bookmarksCount={bookmarks.length}
      />

      {/* Main View Area */}
      <main className="main-content">
        {currentTab === 'home' && (
          <>
            {!searchQuery && featuredArticle && (
              <HeroSection 
                article={featuredArticle} 
                onSelectArticle={handleSelectArticle} 
              />
            )}

            <ArticleList 
              articles={articles}
              onSelectArticle={handleSelectArticle}
              bookmarks={bookmarks}
              onToggleBookmark={handleToggleBookmark}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
          </>
        )}

        {currentTab === 'reader' && (
          <ArticleReader 
            article={activeReadingArticle}
            onBack={() => setCurrentTab('home')}
            isBookmarked={bookmarks.includes(selectedArticleId)}
            onToggleBookmark={handleToggleBookmark}
            onClap={handleClapArticle}
            onAddComment={handleAddComment}
          />
        )}

        {currentTab === 'editor' && (
          <ArticleEditor 
            onSaveArticle={handleSaveArticle}
            initialData={editingArticle}
            onCancel={() => {
              setEditingArticle(null);
              setCurrentTab('home');
            }}
          />
        )}

        {currentTab === 'dashboard' && (
          <Dashboard 
            articles={articles}
            onEditArticle={(art) => {
              setEditingArticle(art);
              setCurrentTab('editor');
            }}
            onDeleteArticle={handleDeleteArticle}
            onNewArticle={() => {
              setEditingArticle(null);
              setCurrentTab('editor');
            }}
            onSelectArticle={handleSelectArticle}
          />
        )}

        {currentTab === 'bookmarks' && (
          <div>
            <div style={{ marginBottom: '32px' }}>
              <h2>Saved Articles ({bookmarkedArticles.length})</h2>
              <p style={{ color: 'var(--text-secondary)' }}>
                Stories you have bookmarked for later reading.
              </p>
            </div>

            {bookmarkedArticles.length > 0 ? (
              <ArticleList 
                articles={bookmarkedArticles}
                onSelectArticle={handleSelectArticle}
                bookmarks={bookmarks}
                onToggleBookmark={handleToggleBookmark}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            ) : (
              <div className="glass-panel" style={{ padding: '60px 20px', textAlign: 'center' }}>
                <h3>No bookmarked stories yet</h3>
                <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
                  Click the bookmark icon on any article to save it here for quick offline access.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer 
        onCategorySelect={(cat) => {
          setCurrentTab('home');
          setSearchQuery(cat);
        }}
        onTabSelect={(tab) => {
          if (tab === 'editor') setEditingArticle(null);
          setCurrentTab(tab);
        }}
      />
    </div>
  );
}
