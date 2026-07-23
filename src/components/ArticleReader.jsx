import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Heart, 
  Bookmark, 
  Share2, 
  Clock, 
  Calendar, 
  MessageSquare, 
  Send, 
  Check, 
  Sparkles,
  List
} from 'lucide-react';

export default function ArticleReader({ 
  article, 
  onBack, 
  isBookmarked, 
  onToggleBookmark,
  onClap,
  onAddComment 
}) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [clappedCount, setClappedCount] = useState(article?.claps || 0);
  const [hasClapped, setHasClapped] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [commentAuthor, setCommentAuthor] = useState('');
  const [copied, setCopied] = useState(false);

  // Track scroll position for reading progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!article) return null;

  const handleClap = () => {
    setClappedCount(prev => prev + 1);
    setHasClapped(true);
    if (onClap) onClap(article.id);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment = {
      id: `c_${Date.now()}`,
      author: commentAuthor.trim() || 'Avid Reader',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${commentAuthor || 'Reader'}`,
      text: commentText.trim(),
      createdAt: new Date().toISOString()
    };

    if (onAddComment) {
      onAddComment(article.id, newComment);
    }
    setCommentText('');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Convert basic markdown tags to styled HTML elements safely
  const renderMarkdown = (content) => {
    if (!content) return null;

    const lines = content.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h3 key={idx}>{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={idx}>{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('# ')) {
        return <h1 key={idx}>{line.replace('# ', '')}</h1>;
      }
      if (line.startsWith('> ')) {
        return <blockquote key={idx}>{line.replace('> ', '')}</blockquote>;
      }
      if (line.startsWith('- ')) {
        return <li key={idx} style={{ marginLeft: '20px' }}>{line.replace('- ', '')}</li>;
      }
      if (line.startsWith('```')) {
        return null; // Handle code blocks clean snippet formatting
      }
      if (line.trim().length === 0) {
        return <div key={idx} style={{ height: '12px' }} />;
      }

      // Format bold, italic, code inline tags
      let parsed = line;
      return (
        <p key={idx} dangerouslySetInnerHTML={{
          __html: parsed
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
        }} />
      );
    });
  };

  return (
    <div className="reader-container">
      {/* Scroll Progress Indicator */}
      <div 
        className="reader-progress-bar" 
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Back Button */}
      <button className="reader-back-btn" onClick={onBack}>
        <ArrowLeft size={18} />
        <span>Back to Articles</span>
      </button>

      {/* Header Info */}
      <div className="reader-header">
        <span className="tag-badge" style={{ marginBottom: '14px' }}>
          {article.category}
        </span>

        <h1 className="reader-title">{article.title}</h1>
        <p className="reader-subtitle">{article.subtitle}</p>

        {/* Author Bar */}
        <div className="reader-author-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <img 
              src={article.author?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"} 
              alt={article.author?.name} 
              className="author-avatar"
            />
            <div>
              <div className="author-name">{article.author?.name || "Lumina Writer"}</div>
              <div className="author-details">
                {article.author?.role || "Contributor"} • Published {new Date(article.publishedAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`} 
              onClick={() => onToggleBookmark(article.id)}
              style={{ position: 'static' }}
            >
              <Bookmark size={16} fill={isBookmarked ? "currentColor" : "none"} />
            </button>

            <button className="theme-toggle-btn" onClick={handleShare} title="Share Link">
              {copied ? <Check size={16} color="var(--accent-emerald)" /> : <Share2 size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Cover Image */}
      {article.coverImage && (
        <img 
          src={article.coverImage} 
          alt={article.title} 
          className="reader-cover-image" 
        />
      )}

      {/* Main Article Content */}
      <article className="markdown-body glass-panel" style={{ padding: '36px 30px' }}>
        {renderMarkdown(article.content)}
      </article>

      {/* Action Bar (Claps & Bookmarks) */}
      <div className="reader-actions-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="clap-btn" onClick={handleClap}>
            <Heart size={20} fill={hasClapped ? "currentColor" : "none"} />
            <span>{clappedCount} Claps</span>
          </button>
          {hasClapped && <span style={{ color: 'var(--accent-emerald)', fontSize: '0.9rem', fontWeight: '600' }}>Appreciated!</span>}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn btn-outline" onClick={handleShare}>
            {copied ? <Check size={16} /> : <Share2 size={16} />}
            <span>{copied ? "Link Copied!" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Author Bio Box */}
      <div className="glass-panel" style={{ padding: '24px', margin: '40px 0', display: 'flex', gap: '20px', alignItems: 'center' }}>
        <img 
          src={article.author?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"} 
          alt={article.author?.name} 
          style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <h4 style={{ marginBottom: '4px' }}>Written by {article.author?.name}</h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {article.author?.bio || "Thoughtful contributor sharing stories on technology, modern engineering, and human-centered design."}
          </p>
        </div>
      </div>

      {/* Comments Section */}
      <div className="comments-section" style={{ marginTop: '40px' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '24px' }}>
          <MessageSquare size={20} color="var(--accent-primary)" />
          <span>Discussion ({article.comments?.length || 0})</span>
        </h3>

        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} className="glass-panel" style={{ padding: '20px', marginBottom: '32px' }}>
          <div style={{ marginBottom: '12px' }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Your Name (Optional)"
              value={commentAuthor}
              onChange={(e) => setCommentAuthor(e.target.value)}
              style={{ marginBottom: '12px' }}
            />
            <textarea 
              className="input-field textarea-field"
              placeholder="What are your thoughts on this story? Leave a polite comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              required
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary btn-sm">
              <Send size={15} />
              <span>Post Response</span>
            </button>
          </div>
        </form>

        {/* Comments List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {article.comments && article.comments.length > 0 ? (
            article.comments.map(c => (
              <div key={c.id} className="glass-panel" style={{ padding: '18px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <img 
                    src={c.avatar} 
                    alt={c.author} 
                    style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>{c.author}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginLeft: '10px' }}>
                      {new Date(c.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{c.text}</p>
              </div>
            ))
          ) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
              No responses yet. Be the first to start the discussion!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
