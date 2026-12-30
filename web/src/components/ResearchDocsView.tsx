import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import { ExternalLink, FileText } from 'lucide-react';
import type { DocManifestEntry } from '../types/data';

interface ResearchDocsViewProps {
  manifest: DocManifestEntry[];
}

const BASE = import.meta.env.BASE_URL;

export function ResearchDocsView({ manifest }: ResearchDocsViewProps) {
  const [selectedDoc, setSelectedDoc] = useState<string>(manifest[0]?.filename || 'README.md');
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`${BASE}content/docs/${selectedDoc}`)
      .then((res) => (res.ok ? res.text() : `# Error\nCould not load ${selectedDoc}`))
      .then((text) => {
        if (!active) return;
        setMarkdown(text);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setMarkdown(`# Error\n${String(err)}`);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDoc]);

  const html = useMemo(() => {
    // Source files are our own trusted repo markdown docs synced at build time
    return marked.parse(markdown, { gfm: true, breaks: false }) as string;
  }, [markdown]);

  const handleDocClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
      return;
    }
    const clean = href.replace(/^\.\//, '');
    if (clean.endsWith('.md') && manifest.some((m) => m.filename === clean)) {
      e.preventDefault();
      setSelectedDoc(clean);
    } else if (href.startsWith('../')) {
      e.preventDefault();
      const repoPath = href.replace(/^\.\.\//, '');
      window.open(`https://github.com/JAICHANGPARK/humanoid-map/blob/main/${repoPath}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="docs-layout">
      <aside className="docs-sidebar" aria-label="Research docs navigation">
        <div className="dock-header" style={{ padding: '6px 8px 10px' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <FileText size={14} /> Research Docs ({manifest.length})
          </span>
        </div>
        {manifest.map((doc) => (
          <button
            key={doc.filename}
            type="button"
            className={`doc-nav-btn ${selectedDoc === doc.filename ? 'active' : ''}`}
            onClick={() => setSelectedDoc(doc.filename)}
          >
            <div>{doc.title}</div>
            <div className="mono" style={{ fontSize: '0.67rem', opacity: 0.65, marginTop: 2 }}>
              {doc.filename}
            </div>
          </button>
        ))}
        <a
          className="badge"
          style={{ marginTop: 12, justifyContent: 'center', padding: 8 }}
          href={`https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/${selectedDoc}`}
          target="_blank"
          rel="noreferrer"
        >
          View on GitHub <ExternalLink size={12} />
        </a>
      </aside>

      <article className="docs-content">
        {loading ? (
          <div className="center-state">
            <div className="spinner" />
            <span>Loading {selectedDoc}...</span>
          </div>
        ) : (
          <div className="md-body" onClick={handleDocClick} dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </article>
    </div>
  );
}
