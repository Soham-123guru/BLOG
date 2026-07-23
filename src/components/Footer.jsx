import React, { useState } from 'react';
import { Sparkles, Send, Globe, Share2, Heart } from 'lucide-react';
import { CATEGORIES } from '../data/initialArticles';

export default function Footer({ onCategorySelect, onTabSelect }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3500);
  };

  return (
    <footer className="footer-container">
      <div className="footer-inner">
        {/* Brand Info */}
        <div>
          <div className="brand-logo" style={{ marginBottom: '16px' }}>
            <div className="brand-icon">
              <Sparkles size={20} />
            </div>
            <span>Lumina<span className="text-gradient">Blog</span></span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '20px' }}>
            A modern, user-friendly publishing engine for writers, developers, and creators. Share knowledge with elegant design and zero distraction.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="#" className="theme-toggle-btn" title="Global Web"><Globe size={16} /></a>
            <a href="#" className="theme-toggle-btn" title="Share Network"><Share2 size={16} /></a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '1rem' }}>Quick Navigation</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onTabSelect('home'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Explore Home</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onTabSelect('editor'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Write Article</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onTabSelect('dashboard'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>My Dashboard</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); onTabSelect('bookmarks'); }} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}>Saved Bookmarks</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '1rem' }}>Topics</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {CATEGORIES.filter(c => c !== 'All').map(c => (
              <span 
                key={c} 
                className="tag-badge"
                style={{ cursor: 'pointer' }}
                onClick={() => onCategorySelect(c)}
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div>
          <h4 style={{ marginBottom: '16px', fontSize: '1rem' }}>Stay Informed</h4>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '14px' }}>
            Get curated high-impact engineering & design articles delivered straight to your inbox once a week.
          </p>
          <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="email" 
              className="input-field" 
              placeholder="Your email..." 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ fontSize: '0.85rem', padding: '10px 12px' }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Send size={14} />
            </button>
          </form>
          {subscribed && (
            <p style={{ color: 'var(--accent-emerald)', fontSize: '0.8rem', marginTop: '8px', fontWeight: '600' }}>
              ✓ Thank you for subscribing!
            </p>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <div>© 2026 Lumina Blog. Created with React & Modern Web Standards.</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          Crafted with <Heart size={14} fill="currentColor" color="var(--accent-rose)" /> for readers worldwide
        </div>
      </div>
    </footer>
  );
}
