import { INITIAL_ARTICLES } from '../data/initialArticles';

const STORAGE_KEY = 'lumina_blog_articles_v1';
const BOOKMARKS_KEY = 'lumina_blog_bookmarks_v1';
const THEME_KEY = 'lumina_blog_theme_v1';

// Initialize storage with initial articles if empty
export const getStoredArticles = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ARTICLES));
      return INITIAL_ARTICLES;
    }
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load articles from localStorage', error);
    return INITIAL_ARTICLES;
  }
};

export const saveArticlesToStorage = (articles) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  } catch (error) {
    console.error('Failed to save articles to localStorage', error);
  }
};

// Bookmarks management
export const getStoredBookmarks = () => {
  try {
    const data = localStorage.getItem(BOOKMARKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    return [];
  }
};

export const toggleBookmarkInStorage = (articleId) => {
  const bookmarks = getStoredBookmarks();
  let updated;
  if (bookmarks.includes(articleId)) {
    updated = bookmarks.filter((id) => id !== articleId);
  } else {
    updated = [...bookmarks, articleId];
  }
  localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  return updated;
};

// Theme management
export const getStoredTheme = () => {
  return localStorage.getItem(THEME_KEY) || 'dark';
};

export const setStoredTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};

// Calculate read time based on word count
export const calculateReadTime = (content = '') => {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} min read`;
};

// Convert image File to Base64 Data URL for local persistence
export const readFileAsDataURL = (file) => {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Selected file is not an image'));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

// Read text file (.md or .json)
export const readFileAsText = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
};

// Parse uploaded Markdown file
export const parseMarkdownFile = (fileName, textContent) => {
  // Extract simple title from first header or filename
  let title = fileName.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
  let content = textContent;
  let subtitle = "";

  const lines = textContent.split('\n');
  const h1Index = lines.findIndex(l => l.startsWith('# '));
  if (h1Index !== -1) {
    title = lines[h1Index].replace(/^#\s+/, '').trim();
    // Remove the title line from content body
    lines.splice(h1Index, 1);
    content = lines.join('\n').trim();
  }

  // Check for subtitle in next non-empty line
  const firstNonEmpty = lines.find(l => l.trim().length > 0 && !l.startsWith('#'));
  if (firstNonEmpty) {
    subtitle = firstNonEmpty.trim().substring(0, 140);
  }

  return {
    title,
    subtitle: subtitle || "Imported Markdown Document",
    content,
    category: "Tech",
    tags: ["Imported", "Markdown"],
    readTime: calculateReadTime(content)
  };
};

// Download object as JSON file
export const exportArticleAsJson = (article) => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(article, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `${article.slug || 'article'}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

// Download article as Markdown file
export const exportArticleAsMarkdown = (article) => {
  const mdContent = `# ${article.title}\n\n*${article.subtitle}*\n\n**Category**: ${article.category}  \n**Author**: ${article.author.name}  \n**Published**: ${new Date(article.publishedAt).toLocaleDateString()}  \n\n---\n\n${article.content}`;
  const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(mdContent);
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `${article.slug || 'article'}.md`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};
