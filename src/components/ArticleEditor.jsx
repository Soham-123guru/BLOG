import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  Image as ImageIcon, 
  Eye, 
  Edit3, 
  Save, 
  Check, 
  X, 
  Sparkles, 
  FileText, 
  Tag, 
  Plus, 
  HelpCircle 
} from 'lucide-react';
import { CATEGORIES } from '../data/initialArticles';
import { 
  calculateReadTime, 
  readFileAsDataURL, 
  readFileAsText, 
  parseMarkdownFile 
} from '../utils/storage';

const COVER_PRESETS = [
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
];

export default function ArticleEditor({ onSaveArticle, initialData = null, onCancel }) {
  const [activeTab, setActiveTab] = useState('edit'); // edit | preview
  const [title, setTitle] = useState(initialData?.title || '');
  const [subtitle, setSubtitle] = useState(initialData?.subtitle || '');
  const [category, setCategory] = useState(initialData?.category || 'Tech');
  const [content, setContent] = useState(initialData?.content || '');
  const [coverImage, setCoverImage] = useState(initialData?.coverImage || COVER_PRESETS[0]);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(initialData?.tags || ['React', 'Web']);
  const [isDraft, setIsDraft] = useState(initialData?.isDraft || false);
  const [authorName, setAuthorName] = useState(initialData?.author?.name || 'Soham User');
  const [authorRole, setAuthorRole] = useState(initialData?.author?.role || 'Creator & Writer');

  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const imageInputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Handle local Image Upload (Convert to Data URL)
  const handleImageUpload = async (file) => {
    if (!file) return;
    try {
      setUploadError('');
      const dataUrl = await readFileAsDataURL(file);
      setCoverImage(dataUrl);
    } catch (err) {
      setUploadError('Failed to process image file. Please upload a valid PNG, JPG, or WebP image.');
    }
  };

  // Handle Document (.md / .json) File Import
  const handleDocumentImport = async (file) => {
    if (!file) return;
    try {
      setUploadError('');
      const text = await readFileAsText(file);
      if (file.name.endsWith('.json')) {
        const parsed = JSON.parse(text);
        if (parsed.title) setTitle(parsed.title);
        if (parsed.subtitle) setSubtitle(parsed.subtitle);
        if (parsed.content) setContent(parsed.content);
        if (parsed.category) setCategory(parsed.category);
        if (parsed.tags) setTags(parsed.tags);
        if (parsed.coverImage) setCoverImage(parsed.coverImage);
      } else {
        // Markdown file
        const parsed = parseMarkdownFile(file.name, text);
        setTitle(parsed.title);
        if (parsed.subtitle) setSubtitle(parsed.subtitle);
        setContent(parsed.content);
        if (parsed.tags) setTags(parsed.tags);
      }
    } catch (err) {
      setUploadError('Failed to read file. Please ensure it is a valid Markdown (.md) or JSON (.json) document.');
    }
  };

  // Drag and drop handlers
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        handleImageUpload(file);
      } else {
        handleDocumentImport(file);
      }
    }
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setUploadError('Please provide both a Title and Content for your article.');
      return;
    }

    const articleData = {
      id: initialData?.id || `art_${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'A compelling story on Lumina Blog',
      slug: title.toLowerCase().replace(/[^a-z0-0]/g, '-').replace(/-+/g, '-'),
      content: content.trim(),
      coverImage,
      category,
      tags: tags.length > 0 ? tags : ['General'],
      author: {
        name: authorName,
        avatar: initialData?.author?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${authorName}`,
        bio: 'Avid content creator and Lumina Blog columnist.',
        role: authorRole
      },
      publishedAt: initialData?.publishedAt || new Date().toISOString(),
      readTime: calculateReadTime(content),
      claps: initialData?.claps || 0,
      isFeatured: initialData?.isFeatured || false,
      isDraft,
      comments: initialData?.comments || []
    };

    onSaveArticle(articleData);
  };

  return (
    <div className="editor-container">
      {/* Editor Header Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div>
          <h2>{initialData ? "Edit Article" : "Create New Article"}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Publish your stories or import existing Markdown & JSON documents with custom images.
          </p>
        </div>

        {/* Tab Switcher */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className={`btn ${activeTab === 'edit' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('edit')}
          >
            <Edit3 size={15} />
            <span>Editor</span>
          </button>
          <button 
            className={`btn ${activeTab === 'preview' ? 'btn-primary' : 'btn-secondary'} btn-sm`}
            onClick={() => setActiveTab('preview')}
          >
            <Eye size={15} />
            <span>Live Preview</span>
          </button>
        </div>
      </div>

      {uploadError && (
        <div className="glass-panel" style={{ padding: '12px 16px', background: 'rgba(244, 63, 94, 0.1)', borderColor: 'var(--accent-rose)', color: 'var(--accent-rose)', marginBottom: '20px' }}>
          {uploadError}
        </div>
      )}

      {activeTab === 'edit' ? (
        <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '28px' }}>
          {/* File Drag and Drop Import Banner */}
          <div 
            className={`upload-dropzone ${dragActive ? 'drag-over' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <UploadCloud size={36} color="var(--accent-primary)" style={{ marginBottom: '10px' }} />
            <h4 style={{ marginBottom: '4px' }}>Drag & Drop an Article (.md, .json) or Image File Here</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              Click to select a file from your computer to automatically populate this draft.
            </p>
            <input 
              type="file" 
              ref={fileInputRef} 
              style={{ display: 'none' }}
              accept=".md,.json,image/*"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  const f = e.target.files[0];
                  if (f.type.startsWith('image/')) handleImageUpload(f);
                  else handleDocumentImport(f);
                }
              }}
            />
          </div>

          {/* Article Title & Subtitle */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Article Title *</label>
            <input 
              type="text" 
              className="input-field"
              placeholder="e.g. Building Scalable Web Systems in 2026"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Subtitle / Teaser</label>
            <input 
              type="text" 
              className="input-field"
              placeholder="A short, catchy summary that appears on cards and search results"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
            />
          </div>

          {/* Category & Cover Image Controls */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Category</label>
              <select 
                className="input-field"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {CATEGORIES.filter(c => c !== 'All').map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Author Name</label>
              <input 
                type="text" 
                className="input-field"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
              />
            </div>
          </div>

          {/* Image Upload Option Section */}
          <div style={{ marginBottom: '24px', padding: '16px', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', marginBottom: '12px' }}>
              <ImageIcon size={18} color="var(--accent-primary)" />
              <span>Cover Image Selection</span>
            </label>

            {/* Direct Image Upload Button */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap' }}>
              <button 
                type="button" 
                className="btn btn-secondary btn-sm"
                onClick={() => imageInputRef.current?.click()}
              >
                <UploadCloud size={15} />
                <span>Upload Local Image File</span>
              </button>
              <input 
                type="file" 
                ref={imageInputRef} 
                style={{ display: 'none' }}
                accept="image/*"
                onChange={(e) => e.target.files?.[0] && handleImageUpload(e.target.files[0])}
              />
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>or paste image URL below:</span>
            </div>

            <input 
              type="url" 
              className="input-field"
              placeholder="https://images.unsplash.com/..."
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              style={{ marginBottom: '12px' }}
            />

            {/* Preset Thumbnails */}
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingTop: '4px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', alignSelf: 'center' }}>Presets:</span>
              {COVER_PRESETS.map((preset, idx) => (
                <img 
                  key={idx}
                  src={preset}
                  alt="Preset"
                  style={{
                    width: '60px',
                    height: '40px',
                    borderRadius: '6px',
                    objectFit: 'cover',
                    cursor: 'pointer',
                    border: coverImage === preset ? '2px solid var(--accent-primary)' : '1px solid transparent'
                  }}
                  onClick={() => setCoverImage(preset)}
                />
              ))}
            </div>

            {/* Image Preview Box */}
            {coverImage && (
              <div className="image-preview-box">
                <img src={coverImage} alt="Cover Preview" className="image-preview-img" />
              </div>
            )}
          </div>

          {/* Tags Input */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>Tags</label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
              <input 
                type="text" 
                className="input-field"
                placeholder="Add a tag (e.g. React, Nextjs)"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTag();
                  }
                }}
              />
              <button type="button" className="btn btn-secondary" onClick={handleAddTag}>
                <Plus size={16} />
              </button>
            </div>
            <div className="tags-row">
              {tags.map(t => (
                <span key={t} className="tag-badge" style={{ cursor: 'pointer' }} onClick={() => handleRemoveTag(t)}>
                  #{t} <X size={12} style={{ marginLeft: '4px' }} />
                </span>
              ))}
            </div>
          </div>

          {/* Article Markdown Body */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontWeight: '600' }}>Article Content (Markdown supported) *</label>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {calculateReadTime(content)} (~{content.trim().split(/\s+/).filter(Boolean).length} words)
              </span>
            </div>
            <textarea 
              className="input-field textarea-field"
              style={{ minHeight: '300px', fontFamily: 'var(--font-code)', fontSize: '0.95rem' }}
              placeholder="Use # for headers, **bold**, *italic*, > blockquotes, ``` for code..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          {/* Bottom Controls */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid var(--glass-border)' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={isDraft}
                onChange={(e) => setIsDraft(e.target.checked)}
                style={{ accentColor: 'var(--accent-primary)', width: '16px', height: '16px' }}
              />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Save as Draft (Private)</span>
            </label>

            <div style={{ display: 'flex', gap: '12px' }}>
              {onCancel && (
                <button type="button" className="btn btn-outline" onClick={onCancel}>
                  Cancel
                </button>
              )}
              <button type="submit" className="btn btn-primary btn-lg">
                <Save size={18} />
                <span>{isDraft ? "Save Draft" : "Publish Article"}</span>
              </button>
            </div>
          </div>
        </form>
      ) : (
        /* Preview Tab */
        <div className="glass-panel" style={{ padding: '36px 30px' }}>
          <span className="tag-badge" style={{ marginBottom: '14px' }}>{category}</span>
          <h1 className="reader-title">{title || "Untitled Article"}</h1>
          <p className="reader-subtitle">{subtitle || "No subtitle provided"}</p>
          {coverImage && <img src={coverImage} alt={title} className="reader-cover-image" />}
          <div className="markdown-body">
            {content ? content.split('\n').map((line, i) => <p key={i}>{line}</p>) : <p>No content written yet.</p>}
          </div>
        </div>
      )}
    </div>
  );
}
