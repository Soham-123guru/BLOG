import React from 'react';
import { Bookmark, Clock, Heart, ArrowUpRight } from 'lucide-react';

export default function ArticleCard({ 
  article, 
  onSelectArticle, 
  isBookmarked, 
  onToggleBookmark 
}) {
  const handleBookmarkClick = (e) => {
    e.stopPropagation();
    onToggleBookmark(article.id);
  };

  return (
    <article 
      className="article-card glass-panel glass-panel-hover"
      onClick={() => onSelectArticle(article.id)}
    >
      <div className="card-image-container">
        <img 
          src={article.coverImage || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"} 
          alt={article.title} 
          className="card-image" 
          loading="lazy"
        />
        <span className="card-category-badge">{article.category}</span>
        
        <button 
          className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
          onClick={handleBookmarkClick}
          title={isBookmarked ? "Remove Bookmark" : "Save Bookmark"}
        >
          <Bookmark size={15} fill={isBookmarked ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="card-body">
        <h3 className="card-title">{article.title}</h3>
        <p className="card-subtitle">{article.subtitle}</p>

        <div className="tags-row">
          {article.tags?.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="tag-badge">#{tag}</span>
          ))}
        </div>

        <div className="card-footer">
          <div className="card-author">
            <img 
              src={article.author?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"} 
              alt={article.author?.name} 
              className="card-author-avatar"
            />
            <span className="card-author-name">{article.author?.name || "Author"}</span>
          </div>

          <div className="card-meta-info">
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Clock size={13} />
              {article.readTime}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Heart size={13} fill="currentColor" color="var(--accent-rose)" />
              {article.claps || 0}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
