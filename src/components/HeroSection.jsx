import React from 'react';
import { Flame, Clock, Heart, ArrowRight } from 'lucide-react';

export default function HeroSection({ article, onSelectArticle }) {
  if (!article) return null;

  return (
    <section className="hero-section glass-panel">
      <div className="hero-backdrop" />

      <div className="hero-content">
        <div className="hero-badge">
          <Flame size={14} />
          <span>Featured Story</span>
        </div>

        <h1 className="hero-title">{article.title}</h1>
        <p className="hero-subtitle">{article.subtitle}</p>

        <div className="hero-meta" style={{ marginBottom: '24px' }}>
          <img 
            src={article.author?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"} 
            alt={article.author?.name} 
            className="author-avatar"
          />
          <div className="author-info">
            <span className="author-name">{article.author?.name || "Lumina Team"}</span>
            <span className="author-details">
              {new Date(article.publishedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} • {article.readTime}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button 
            className="btn btn-primary btn-lg" 
            onClick={() => onSelectArticle(article.id)}
          >
            <span>Read Featured Story</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div 
        className="hero-image-wrapper"
        onClick={() => onSelectArticle(article.id)}
        style={{ cursor: 'pointer' }}
      >
        <img 
          src={article.coverImage} 
          alt={article.title} 
          className="hero-image"
        />
      </div>
    </section>
  );
}
