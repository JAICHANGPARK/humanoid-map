import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import { ExternalLink } from 'lucide-react';
import type { DocManifestEntry } from '../types/data';

interface ResearchDocsViewProps {
  manifest: DocManifestEntry[];
  initialDoc?: string | null;
  locale: string;
  t: (key: string, fallback?: string) => string;
}

const BASE = import.meta.env.BASE_URL;

const DOC_LANG_LABELS: Record<string, string> = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  'zh-Hans': '简体中文',
};

function resolveDocLocale(
  targetLocale: string,
  available: string[]
): { resolved: string; isFallback: boolean } {
  if (available.includes(targetLocale)) {
    return { resolved: targetLocale, isFallback: false };
  }
  if (targetLocale === 'zh-Hant' && available.includes('zh-Hans')) {
    return { resolved: 'zh-Hans', isFallback: false };
  }
  if (available.includes('en')) {
    return { resolved: 'en', isFallback: targetLocale !== 'en' };
  }
  return { resolved: available[0] || 'ko', isFallback: targetLocale !== (available[0] || 'ko') };
}

export function ResearchDocsView({ manifest, initialDoc, locale, t }: ResearchDocsViewProps) {
  const [selectedDoc, setSelectedDoc] = useState<string>(initialDoc || manifest[0]?.filename || 'README.md');
  const [docLangOverride, setDocLangOverride] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialDoc) {
      setSelectedDoc(initialDoc);
    }
  }, [initialDoc]);

  useEffect(() => {
    setDocLangOverride(null);
  }, [locale]);

  const activeEntry = useMemo(
    () => manifest.find((m) => m.filename === selectedDoc),
    [manifest, selectedDoc]
  );

  const availableLocales = activeEntry?.available_locales?.length
    ? activeEntry.available_locales
    : ['ko'];

  const { resolved: effectiveDocLang, isFallback } = useMemo(() => {
    if (docLangOverride && availableLocales.includes(docLangOverride)) {
      return { resolved: docLangOverride, isFallback: false };
    }
    return resolveDocLocale(locale, availableLocales);
  }, [docLangOverride, locale, availableLocales]);

  const docFetchPath =
    effectiveDocLang === 'ko'
      ? `${BASE}content/docs/${selectedDoc}`
      : `${BASE}content/docs/${effectiveDocLang}/${selectedDoc}`;

  const githubDocPath =
    effectiveDocLang === 'ko'
      ? `docs/${selectedDoc}`
      : `docs/${effectiveDocLang}/${selectedDoc}`;

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(docFetchPath)
      .then((res) => {
        if (res.ok) return res.text();
        // Secondary fallback to root Korean doc if localized edition failed to load
        return fetch(`${BASE}content/docs/${selectedDoc}`).then((fallbackRes) =>
          fallbackRes.ok ? fallbackRes.text() : `# Error\nCould not load ${selectedDoc}`
        );
      })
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
  }, [docFetchPath, selectedDoc]);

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
      const repoPath = href.replace(/^(\.\.\/)+/, '');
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
        {manifest.map((doc) => {
          const localizedTitle = doc.title_key ? t(doc.title_key, doc.title) : doc.title;
          return (
            <button
              key={doc.filename}
              type="button"
              className={`doc-nav-btn ${selectedDoc === doc.filename ? 'active' : ''}`}
              onClick={() => setSelectedDoc(doc.filename)}
            >
              <div>{localizedTitle}</div>
              <div style={{ color: 'var(--text-muted)', marginTop: 2 }}>{doc.filename}</div>
            </button>
          );
        })}
        <a
          className="text-action"
          style={{ padding: '12px 10px', display: 'inline-flex', alignItems: 'center', gap: 5 }}
          href={`https://github.com/JAICHANGPARK/humanoid-map/blob/main/${githubDocPath}`}
          target="_blank"
          rel="noreferrer"
        >
          {t('view_on_github', 'View on GitHub')} <ExternalLink size={13} />
        </a>
      </aside>

      <article className="docs-content">
        <div className="doc-lang-bar" role="group" aria-label={t('doc_language', 'Document language')}>
          <span className="doc-lang-label">{t('doc_language', 'Document language')}</span>
          <div className="doc-lang-buttons">
            {availableLocales.map((loc) => (
              <button
                key={loc}
                type="button"
                className={`doc-lang-btn ${effectiveDocLang === loc ? 'active' : ''}`}
                onClick={() => setDocLangOverride(loc)}
              >
                {DOC_LANG_LABELS[loc] || loc}
              </button>
            ))}
          </div>
          {isFallback && (
            <span className="doc-fallback-note">
              {t('doc_edition_note', 'Showing the English edition of this document.')}
            </span>
          )}
        </div>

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
