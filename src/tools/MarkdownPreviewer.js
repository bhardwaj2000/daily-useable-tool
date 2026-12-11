import React, { useState } from 'react';
import CopyButton from '../components/CopyButton';

const MarkdownPreviewer = () => {
  const [markdown, setMarkdown] = useState(`# Welcome to Markdown Previewer

## Features
- **Bold** and *italic* text
- Lists and checklists
- Code blocks and inline \`code\`
- Links and images

## Example Code
\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

## Blockquotes
> This is a blockquote. It can span multiple lines.

## Tables
| Feature | Status |
|---------|--------|
| Dark Mode | ✅ |
| Responsive | ✅ |
| Fast | ✅ |

Happy writing! 📝
`);

  const parseMarkdown = (text) => {
    let html = text
      .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code class="language-$1">$2</code></pre>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h1>$1</h1>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>')
      .replace(/^\- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>')
      .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />')
      .replace(/---/g, '<hr />')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br />');

    html = `<p>${html}</p>`;
    html = html.replace(/<p>(<h[1-6]>)/g, '$1');
    html = html.replace(/(<\/h[1-6]>)<\/p>/g, '$1');
    html = html.replace(/<p>(<pre>)/g, '$1');
    html = html.replace(/(<\/pre>)<\/p>/g, '$1');
    html = html.replace(/<p>(<ul>)/g, '$1');
    html = html.replace(/(<\/ul>)<\/p>/g, '$1');
    html = html.replace(/<p>(<blockquote>)/g, '$1');
    html = html.replace(/(<\/blockquote>)<\/p>/g, '$1');
    html = html.replace(/<p>(<hr \/>)/g, '$1');
    html = html.replace(/<p><br \/><\/p>/g, '');

    return html;
  };

  return (
    <div className="tool-container">
      <h2 className="tool-title">📄 Markdown Previewer</h2>
      <p className="tool-description">Write and preview Markdown with live rendering</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="input-group">
          <label className="input-label">Markdown Input</label>
          <textarea
            className="input-field"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            placeholder="Write your markdown here..."
            style={{ minHeight: '400px', fontFamily: 'monospace', fontSize: '0.9rem' }}
          />
        </div>

        <div className="input-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <label className="input-label" style={{ margin: 0 }}>Preview</label>
            <CopyButton text={markdown} />
          </div>
          <div
            style={{
              minHeight: '400px',
              padding: '1rem',
              background: 'var(--bg-color)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              overflowY: 'auto',
              lineHeight: 1.7
            }}
            className="markdown-preview"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(markdown) }}
          />
        </div>
      </div>

      <style>{`
        .markdown-preview h1 { font-size: 1.75rem; margin: 1rem 0 0.5rem; color: var(--text-color); }
        .markdown-preview h2 { font-size: 1.4rem; margin: 1rem 0 0.5rem; color: var(--text-color); }
        .markdown-preview h3 { font-size: 1.15rem; margin: 0.75rem 0 0.5rem; color: var(--text-color); }
        .markdown-preview p { margin: 0.75rem 0; }
        .markdown-preview code { background: var(--bg-tertiary); padding: 0.2rem 0.4rem; border-radius: 4px; font-size: 0.9em; }
        .markdown-preview pre { background: var(--bg-tertiary); padding: 1rem; border-radius: var(--radius-md); overflow-x: auto; }
        .markdown-preview pre code { background: none; padding: 0; }
        .markdown-preview blockquote { border-left: 4px solid var(--primary-color); padding-left: 1rem; margin: 1rem 0; color: var(--text-secondary); }
        .markdown-preview ul, .markdown-preview ol { margin: 0.75rem 0; padding-left: 1.5rem; }
        .markdown-preview li { margin: 0.35rem 0; }
        .markdown-preview a { color: var(--primary-color); }
        .markdown-preview img { max-width: 100%; border-radius: var(--radius-md); }
        .markdown-preview hr { border: none; border-top: 1px solid var(--border-color); margin: 1.5rem 0; }
      `}</style>
    </div>
  );
};

export default MarkdownPreviewer;
