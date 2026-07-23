import React, { useState } from 'react';
import ArticleCard from './ArticleCard';
import { CATEGORIES } from '../data/initialArticles';
import { Search, SlidersHorizontal, BookOpen, Sparkles } from 'lucide-react';

export default function ArticleList({ 
  articles, 
  onSelectArticle, 
  bookmarks, 
  onToggleBookmark,
  searchQuery,
  setSearchQuery
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("latest"); // latest, popular, readTime

  // Filter articles by category & search query
  const filteredArticles = articles.filter(article => {
    if (article.isDraft) return false;

    const matchesCategory = selectedCategory === "All" || article.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      article.title.toLowerCase().includes(q) ||
      article.subtitle.toLowerCase().includes(q) ||
      article.tags?.some(tag => tag.toLowerCase().includes(q)) ||
      article.category.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  // Sort articles
  const sortedArticles = [...filteredArticles].sort((a, b) => {
    if (sortBy === 'popular') return (b.claps || 0) - (a.claps || 0);
    if (sortBy === 'readTime') return parseInt(a.readTime) - parseInt(b.readTime);
    return new Date(b.publishedAt) - new Date(a.publishedAt);
  });

  return (
    <div className="article-list-section">
      {/* Search & Category Filter Toolbar */}
      <div className="toolbar-section">
        <div className="search-filter-row">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={18} />
            <input 
              type="text" 
              className="input-field search-input"
              placeholder="Search articles by title, tags, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <SlidersHorizontal size={16} color="var(--text-muted)" />
            <select 
              className="input-field" 
              style={{ width: 'auto', padding: '10px 14px', cursor: 'pointer' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="latest">Sort: Latest Stories</option>
              <option value="popular">Sort: Most Popular</option>
              <option value="readTime">Sort: Short Read Time</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="categories-scroll">
          {CATEGORIES.map(category => (
            <button 
              key={category}
              className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Article Cards */}
      {sortedArticles.length > 0 ? (
        <div className="articles-grid">
          {sortedArticles.map(article => (
            <ArticleCard 
              key={article.id}
              article={article}
              onSelectArticle={onSelectArticle}
              isBookmarked={bookmarks.includes(article.id)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '60px 20px', textAlign: 'center', margin: '40px 0' }}>
          <BookOpen size={48} color="var(--accent-primary)" style={{ marginBottom: '16px', opacity: 0.6 }} />
          <h3>No articles found</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '8px', maxWidth: '400px', margin: '8px auto 0' }}>
            We couldn't find any articles matching your search criteria. Try adjusting your query or category filters.
          </p>
        </div>
      )}
    </div>
  );
}
