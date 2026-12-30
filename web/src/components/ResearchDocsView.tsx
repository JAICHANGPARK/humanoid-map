import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import { ExternalLink } from 'lucide-react';
import type { DocManifestEntry } from '../types/data';

interface ResearchDocsViewProps {
  manifest: DocManifestEntry[];
  initialDoc?: string | null;
  t: (key: string, fallback?: string) => string;
}

const BASE = import.meta.env.BASE_URL;

export function ResearchDocsView({ manifest, initialDoc, t }: ResearchDocsViewProps) {
  const [selectedDoc, setSelectedDoc] = useState<string>(initialDoc || manifest[0]?.filename || 'README.md');
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialDoc) {
      setSelectedDoc(initialDoc);
    }
  }, [initialDoc]);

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
    const raw = marked.parse(markdown, { gfm: true, breaks: false }) as string;
    return raw.replace(/src="visuals\//g, `src="${BASE}content/docs/visuals/`);
  }, [markdown]);

  const handleDocClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest('a');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    if (!href || href.startsWith('http://') || href.startsWith('https://') || href.startsWith('#')) {
      return;
    }
    const clean = href.replace(/^\.\//, '');
    const basename = clean.split('/').pop() || '';
    if (clean.endsWith('.md') && manifest.some((m) => m.filename === basename)) {
      e.preventDefault();
      setSelectedDoc(basename);
      return;
    }
    if (href.startsWith('file://')) {
      e.preventDefault();
      return;
    }
    if (href.startsWith('../')) {
      e.preventDefault();
      const repoPath = href.replace(/^\.\.\//, '');
      window.open(
        `https://github.com/JAICHANGPARK/humanoid-map/blob/main/${repoPath}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  return (
    <div className="docs-layout">
      <aside className="docs-sidebar" aria-label={t('research_docs', 'Research documents')}>
        <div className="rail-label" style={{ padding: '6px 10px 10px' }}>
          {t('research_docs', 'Research documents')} ({manifest.length})
        </div>
        {manifest.map((doc) => (
          <button
            key={doc.filename}
            type="button"
            className={`doc-nav-btn ${selectedDoc === doc.filename ? 'active' : ''}`}
            onClick={() => setSelectedDoc(doc.filename)}
          >
            <div>{doc.title}</div>
            <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>{doc.filename}</div>
          </button>
        ))}
        <a
          className="text-action"
          style={{ padding: '12px 10px', display: 'inline-flex', alignItems: 'center', gap: 5 }}
          href={`https://github.com/JAICHANGPARK/humanoid-map/blob/main/docs/${selectedDoc}`}
          target="_blank"
          rel="noreferrer"
        >
          {t('view_on_github', 'View on GitHub')} <ExternalLink size={13} />
        </a>
      </aside>

      <article className="docs-content">
        {loading ? (
          <div className="center-state">
            <div className="spinner" />
          </div>
        ) : (
          <div className="md-body" onClick={handleDocClick} dangerouslySetInnerHTML={{ __html: html }} />
        )}
      </article>
    </div>
  );
}
