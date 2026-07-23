import React, { useState } from 'react';
import { 
  FileText, 
  Edit3, 
  Trash2, 
  Download, 
  Heart, 
  Eye, 
  Plus, 
  CheckCircle, 
  Clock, 
  Sparkles,
  BookOpen
} from 'lucide-react';
import { exportArticleAsJson, exportArticleAsMarkdown } from '../utils/storage';

export default function Dashboard({ 
  articles, 
  onEditArticle, 
  onDeleteArticle, 
  onNewArticle,
  onSelectArticle 
}) {
  const [filter, setFilter] = useState('all'); // all, published, draft

  const filteredArticles = articles.filter(a => {
    if (filter === 'published') return !a.isDraft;
    if (filter === 'draft') return a.isDraft;
    return true;
  });

  const totalClaps = articles.reduce((acc, curr) => acc + (curr.claps || 0), 0);
  const publishedCount = articles.filter(a => !a.isDraft).length;
  const draftCount = articles.filter(a => a.isDraft).length;

  return (
    <div className="dashboard-container">
      {/* Dashboard Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
        <div>
          <h2>Articles Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Manage your publications, edit drafts, export documents, and review audience stats.
          </p>
        </div>

        <button className="btn btn-primary" onClick={onNewArticle}>
          <Plus size={17} />
          <span>New Article</span>
        </button>
      </div>

      {/* Analytics Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '36px' }}>
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>Total Articles</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', fontFamily: 'var(--font-heading)' }}>{articles.length}</div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>Published Stories</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent-emerald)', fontFamily: 'var(--font-heading)' }}>{publishedCount}</div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>Drafts</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent-amber)', fontFamily: 'var(--font-heading)' }}>{draftCount}</div>
        </div>

        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '6px' }}>Total Reader Claps</div>
          <div style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent-rose)', fontFamily: 'var(--font-heading)' }}>{totalClaps}</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <button 
          className={`category-pill ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All ({articles.length})
        </button>
        <button 
          className={`category-pill ${filter === 'published' ? 'active' : ''}`}
          onClick={() => setFilter('published')}
        >
          Published ({publishedCount})
        </button>
        <button 
          className={`category-pill ${filter === 'draft' ? 'active' : ''}`}
          onClick={() => setFilter('draft')}
        >
          Drafts ({draftCount})
        </button>
      </div>

      {/* Articles Table/List */}
      {filteredArticles.length > 0 ? (
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--glass-border)', display: 'grid', gridTemplateColumns: '3fr 1fr 1fr 1.5fr', fontWeight: '600', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
            <span>ARTICLE TITLE</span>
            <span>CATEGORY</span>
            <span>STATUS</span>
            <span style={{ textAlign: 'right' }}>ACTIONS</span>
          </div>

          {filteredArticles.map(art => (
            <div 
              key={art.id}
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid var(--glass-border)',
                display: 'grid',
                gridTemplateColumns: '3fr 1fr 1fr 1.5fr',
                alignItems: 'center',
                transition: 'background 0.2s ease'
              }}
            >
              <div>
                <h4 
                  style={{ cursor: 'pointer', marginBottom: '4px' }} 
                  onClick={() => onSelectArticle(art.id)}
                  className="card-title"
                >
                  {art.title}
                </h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {art.readTime} • {new Date(art.publishedAt).toLocaleDateString()}
                </div>
              </div>

              <div>
                <span className="tag-badge">{art.category}</span>
              </div>

              <div>
                {art.isDraft ? (
                  <span className="tag-badge" style={{ background: 'rgba(245, 158, 11, 0.15)', color: 'var(--accent-amber)', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                    Draft
                  </span>
                ) : (
                  <span className="tag-badge" style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)', borderColor: 'rgba(16, 185, 129, 0.3)' }}>
                    Published
                  </span>
                )}
              </div>

              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button 
                  className="btn btn-outline btn-sm" 
                  onClick={() => onSelectArticle(art.id)}
                  title="View Article"
                >
                  <Eye size={14} />
                </button>

                <button 
                  className="btn btn-secondary btn-sm" 
                  onClick={() => onEditArticle(art)}
                  title="Edit Article"
                >
                  <Edit3 size={14} />
                </button>

                <button 
                  className="btn btn-outline btn-sm" 
                  onClick={() => exportArticleAsMarkdown(art)}
                  title="Export Markdown (.md)"
                >
                  <Download size={14} />
                </button>

                <button 
                  className="btn btn-danger btn-sm" 
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete "${art.title}"?`)) {
                      onDeleteArticle(art.id);
                    }
                  }}
                  title="Delete Article"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <p style={{ color: 'var(--text-muted)' }}>No articles found under this filter.</p>
        </div>
      )}
    </div>
  );
}
