export const INITIAL_ARTICLES = [
  {
    id: "art-1",
    title: "The Architecture of Modern Web Applications in 2026",
    subtitle: "How micro-frontends, edge computing, and real-time state shape the future of user interfaces.",
    slug: "architecture-modern-web-apps-2026",
    content: `Building high-performance web applications requires balancing developer velocity with exceptional user experience. In 2026, web application architecture has shifted fundamentally towards edge-first execution and fluid micro-interactions.

### 1. Edge-First Rendering & Micro-Frontends
Modern frameworks have evolved beyond traditional SSR vs CSR debates. By deploying serverless edge handlers physically close to users, response times stay under **15 milliseconds** worldwide.

> *"The web should feel instantaneous. Every millisecond of latency is a friction point in human context switching."*

Key architectural shifts include:
- **Zero-bundle UI streaming** with selective hydration
- **Colocated data fetching** directly at component boundaries
- **Resilient offline-first synchronization** using local storage and IndexedDB

### 2. Design Systems with CSS Custom Properties
Instead of relying on heavy utility runtime parsers, modern CSS with native container queries, cascade layers (\`@layer\`), and color space controls (like \`oklch\`) enables rich visual design without sacrificing load speed.

\`\`\`javascript
// Example: Dynamic theme switcher using custom properties
function setThemeTokens(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  console.log(\`Theme switched to \${theme}\`);
}
\`\`\`

### 3. What Comes Next?
As web standards expand, developers who master clean component abstractions and light-footprint state management will build the most durable software.`,
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    category: "Tech",
    tags: ["Web Architecture", "React", "JavaScript", "Performance"],
    author: {
      name: "Alex Rivera",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      bio: "Staff Principal Engineer & Systems Architect. Writing about software engineering, frontend performance, and edge computing.",
      role: "Lead Architect"
    },
    publishedAt: "2026-07-20T10:30:00Z",
    readTime: "5 min read",
    claps: 248,
    isFeatured: true,
    isDraft: false,
    comments: [
      {
        id: "c1",
        author: "Elena Rostova",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
        text: "Spot on analysis regarding edge rendering. The drop in latency for global users is night and day!",
        createdAt: "2026-07-21T14:20:00Z"
      },
      {
        id: "c2",
        author: "David Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
        text: "Using native CSS container queries has simplified our responsive grids completely.",
        createdAt: "2026-07-22T09:15:00Z"
      }
    ]
  },
  {
    id: "art-2",
    title: "Mastering Visual Hierarchy & Glassmorphism in Modern UI",
    subtitle: "Design principles for creating depth, focus, and tactile aesthetics in contemporary digital products.",
    slug: "mastering-visual-hierarchy-glassmorphism",
    content: `Visual hierarchy is the invisible conductor of user interaction. When done thoughtfully, it guides the reader's eye effortlessly across information without cognitive overload.

### The Science of Contrast and Spacing
Great design relies heavily on proportional relationships:
1. **Typographic Scale**: Establishing strict ratio increments for headers vs body text.
2. **Whitespace Rhythm**: Utilizing consistent 8px/16px padding grids for predictable layout flows.
3. **Subtle Depth**: Using multi-layered box shadows and frosted backdrop blurs (\`backdrop-filter: blur(12px)\`).

\`\`\`css
/* Glassmorphism Card Spec */
.glass-panel {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.37);
}
\`\`\`

> *"Design is not just what it looks like and feels like. Design is how it works."*

### Designing for Dark & Light Themes
Always define semantic design tokens for background colors, surface overlays, and contrast ratios to preserve legibility across lighting conditions.`,
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80",
    category: "Design",
    tags: ["UI Design", "UX", "CSS", "Glassmorphism", "Typography"],
    author: {
      name: "Sophia Martinez",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80",
      bio: "Product Designer & Visual Craftsman. Passionate about micro-interactions and accessible UI patterns.",
      role: "Design Lead"
    },
    publishedAt: "2026-07-18T16:45:00Z",
    readTime: "4 min read",
    claps: 189,
    isFeatured: true,
    isDraft: false,
    comments: [
      {
        id: "c3",
        author: "Marcus Vance",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
        text: "The glassmorphism CSS code snippet is super helpful! Saved to my snippets folder.",
        createdAt: "2026-07-19T11:05:00Z"
      }
    ]
  },
  {
    id: "art-3",
    title: "Building Generative AI Workflows for Content Creators",
    subtitle: "Practical strategies for integrating autonomous LLM tools into writing and publication pipelines.",
    slug: "generative-ai-workflows-content-creators",
    content: `Artificial intelligence has transformed content production from manual draft iterations into collaborative human-AI brainstorming.

### Enhancing Creativity, Not Replacing Intent
The goal of AI in publishing is not low-quality automation, but accelerating research, structuring outlines, and generating contextual media assets.

- **Automated Research Summaries**: Digesting lengthy PDF reports into structured key takeaways.
- **Dynamic Image Generation**: Crafting bespoke article banners matched to content tone.
- **Multilingual Localization**: Preserving stylistic nuances while translating articles across global markets.

\`\`\`json
{
  "workflow": "Content Enrichment",
  "steps": ["Outline Generation", "Draft Expansion", "Fact Check", "Asset Creation"],
  "status": "Automated"
}
\`\`\`

### Ethical Publishing & Transparency
Always maintain human editorial control. Content carries authority when backed by real experience and verified insights.`,
    coverImage: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80",
    category: "AI & Data",
    tags: ["AI", "Generative Tools", "Writing", "Workflows"],
    author: {
      name: "Dr. Aris Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      bio: "AI Research Scientist & Technology Columnist. Exploring machine intelligence and human augmentation.",
      role: "AI Researcher"
    },
    publishedAt: "2026-07-15T08:12:00Z",
    readTime: "6 min read",
    claps: 312,
    isFeatured: false,
    isDraft: false,
    comments: []
  },
  {
    id: "art-4",
    title: "The Art of Focused Writing: Crafting Articles People Love to Read",
    subtitle: "Actionable techniques for structuring narratives, polishing prose, and maintaining reader engagement.",
    slug: "art-of-focused-writing-crafting-articles",
    content: `Writing online is an exercise in clarity. Readers scan before they commit, which means your opening lines and formatting determine whether your post gets read or ignored.

### 1. Hooking the Reader Immediately
Start with a provocative question, a surprising stat, or a vivid story. Skip length introductions that state the obvious.

### 2. Formatting for Scannability
Use subheadings, bullet lists, bold text, and blockquotes to create visual anchors:
- Short paragraphs (2-3 sentences max)
- Action-oriented headings
- Highlighting key metrics

> *"Simple writing isn't simplistic. It's the ultimate form of respect for your reader's time."*

### 3. The Power of Editing
Never publish your first draft. Read your article aloud to catch awkward phrasing, redundant adverbs, and passive voice constructions.`,
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
    category: "Writing",
    tags: ["Writing", "Content Strategy", "Creativity", "Blogging"],
    author: {
      name: "Claire Sterling",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      bio: "Managing Editor & Essayist. Helping writers turn ideas into compelling digital stories.",
      role: "Senior Editor"
    },
    publishedAt: "2026-07-10T12:00:00Z",
    readTime: "3 min read",
    claps: 145,
    isFeatured: false,
    isDraft: false,
    comments: []
  }
];

export const CATEGORIES = [
  "All",
  "Tech",
  "Design",
  "AI & Data",
  "Writing",
  "Lifestyle"
];
