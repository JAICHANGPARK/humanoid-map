import { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import { ChevronDown, ChevronUp, ExternalLink, Network } from 'lucide-react';
import type { DocManifestEntry, LocaleMeta } from '../types/data';

interface ResearchDocsViewProps {
  manifest: DocManifestEntry[];
  initialDoc?: string | null;
  initialMode?: 'reports' | 'okf';
  locale: string;
  locales: LocaleMeta[];
  theme?: 'dark' | 'light';
  t: (key: string, fallback?: string) => string;
}

const BASE = import.meta.env.BASE_URL;
const RTL_CODES = new Set(['ar', 'he', 'fa']);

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

export function ResearchDocsView({
  manifest,
  initialDoc,
  initialMode = 'reports',
  locale,
  locales,
  theme = 'light',
  t,
}: ResearchDocsViewProps) {
  const [mode, setMode] = useState<'reports' | 'okf'>(initialMode);
  const [selectedDoc, setSelectedDoc] = useState<string>(initialDoc || manifest[0]?.filename || 'README.md');
  const [docLangOverride, setDocLangOverride] = useState<string | null>(null);
  const [markdown, setMarkdown] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [mobileDocsOpen, setMobileDocsOpen] = useState(false);
  const mdBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (initialDoc) {
      setSelectedDoc(initialDoc);
      setMode('reports');
    }
  }, [initialDoc]);

  useEffect(() => {
    setDocLangOverride(null);
  }, [locale]);

  const localeMetaByCode = useMemo(
    () => new Map(locales.map((l) => [l.code, l])),
    [locales]
  );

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

  const effectiveDocDir: 'ltr' | 'rtl' =
    localeMetaByCode.get(effectiveDocLang)?.dir ||
    (RTL_CODES.has(effectiveDocLang) ? 'rtl' : 'ltr');

  const docFetchPath =
    effectiveDocLang === 'ko'
      ? `${BASE}content/docs/${selectedDoc}`
      : `${BASE}content/docs/${effectiveDocLang}/${selectedDoc}`;

  const githubDocPath =
    effectiveDocLang === 'ko'
      ? `docs/${selectedDoc}`
      : `docs/${effectiveDocLang}/${selectedDoc}`;

  useEffect(() => {
    if (mode !== 'reports') return;
    let active = true;
    setLoading(true);
    fetch(docFetchPath)
      .then((res) => {
        if (res.ok) return res.text();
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
  }, [docFetchPath, selectedDoc, mode]);

  const html = useMemo(() => {
    const raw = marked.parse(markdown, { gfm: true, breaks: false }) as string;
    return raw.replace(/src="visuals\//g, `src="${BASE}content/docs/visuals/`);
  }, [markdown]);

  useEffect(() => {
    if (loading || mode !== 'reports' || !mdBodyRef.current) return;
    const codeNodes = mdBodyRef.current.querySelectorAll<HTMLElement>('pre > code.language-mermaid');
    if (codeNodes.length === 0) return;

    let cancelled = false;
    (async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        if (cancelled) return;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'strict',
          theme: theme === 'dark' ? 'dark' : 'default',
          fontFamily: 'Plus Jakarta Sans, Noto Sans KR, system-ui, sans-serif',
          flowchart: { useMaxWidth: true },
        });
        for (let i = 0; i < codeNodes.length; i++) {
          if (cancelled) return;
          const codeEl = codeNodes[i];
          const preEl = codeEl.parentElement;
          if (!preEl || !preEl.parentNode) continue;
          const source = (codeEl.textContent || '').trim();
          if (!source) continue;
          const id = `mermaid-${Date.now()}-${i}`;
          try {
            const { svg, bindFunctions } = await mermaid.render(id, source);
            if (cancelled) return;
            const figure = document.createElement('figure');
            figure.className = 'mermaid-figure';
            figure.setAttribute('role', 'img');
            figure.setAttribute('aria-label', 'Mermaid diagram');
            figure.innerHTML = svg;
            bindFunctions?.(figure);
            preEl.replaceWith(figure);
          } catch {
            document.getElementById(`d${id}`)?.remove();
          }
        }
      } catch {
        // Leave raw code block visible if Mermaid chunk fails to load
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [html, loading, mode, theme, selectedDoc, effectiveDocLang]);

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

  const okfViewerUrl = `${BASE}content/okf/viz.html`;

  return (
    <div className="docs-shell">
      <div className="docs-mode-bar">
        <div className="segmented" role="group" aria-label={t('nav_docs', 'Docs')}>
          <button
            type="button"
            className={`seg-btn ${mode === 'reports' ? 'active' : ''}`}
            aria-pressed={mode === 'reports'}
            onClick={() => setMode('reports')}
          >
            {t('docs_mode_reports', 'Research reports')} ({manifest.length})
          </button>
          <button
            type="button"
            className={`seg-btn ${mode === 'okf' ? 'active' : ''}`}
            aria-pressed={mode === 'okf'}
            onClick={() => setMode('okf')}
          >
            <Network size={13} style={{ verticalAlign: '-2px', marginInlineEnd: 5 }} aria-hidden="true" />
            {t('docs_mode_okf', 'Knowledge Graph (OKF)')} (38)
          </button>
        </div>

        {mode === 'okf' && (
          <div className="okf-bar-actions">
            <a
              className="text-action"
              href="https://github.com/JAICHANGPARK/humanoid-map/tree/main/okf"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
            >
              okf/ <ExternalLink size={12} />
            </a>
            <a
              className="export-btn"
              href={okfViewerUrl}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'none' }}
            >
              {t('okf_open_fullscreen', 'Open full screen')} <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>

      {mode === 'okf' ? (
        <div className="okf-wrap">
          <div className="okf-info-line">
            {t(
              'okf_banner_desc',
              'Interactive OKF v0.3 knowledge graph connecting 34 concepts across datasets, research reports, regions, policies, metrics, and playbooks.'
            )}
          </div>
          <iframe
            className="okf-frame"
            src={okfViewerUrl}
            title={t('docs_mode_okf', 'Knowledge Graph (OKF)')}
          />
        </div>
      ) : (
        <div className="docs-layout">
          <button
            type="button"
            className="docs-mobile-toggle"
            aria-expanded={mobileDocsOpen}
            aria-controls="docs-sidebar-list"
            onClick={() => setMobileDocsOpen((v) => !v)}
          >
            <span>
              {t('research_docs', 'Research documents')} ({manifest.length})
            </span>
            {mobileDocsOpen ? <ChevronUp size={15} aria-hidden="true" /> : <ChevronDown size={15} aria-hidden="true" />}
          </button>
          <aside
            id="docs-sidebar-list"
            className={`docs-sidebar ${mobileDocsOpen ? 'open' : ''}`}
            aria-label={t('research_docs', 'Research documents')}
          >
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
                  aria-current={selectedDoc === doc.filename ? 'true' : undefined}
                  onClick={() => {
                    setSelectedDoc(doc.filename);
                    setMobileDocsOpen(false);
                  }}
                >
                  <div>{localizedTitle}</div>
                  <div dir="ltr" style={{ color: 'var(--text-muted)', marginTop: 2, unicodeBidi: 'isolate' }}>
                    {doc.filename}
                  </div>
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
              <label className="doc-lang-label" htmlFor="doc-lang-select">
                {t('doc_language', 'Document language')}
              </label>
              <select
                id="doc-lang-select"
                className="native-select doc-lang-select"
                value={effectiveDocLang}
                onChange={(e) => setDocLangOverride(e.target.value)}
                aria-label={t('doc_language', 'Document language')}
              >
                {availableLocales.map((loc) => {
                  const meta = localeMetaByCode.get(loc);
                  const label = meta ? `${meta.name_native} (${meta.code})` : loc;
                  return (
                    <option key={loc} value={loc}>
                      {label}
                    </option>
                  );
                })}
              </select>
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
              <div
                key={`${selectedDoc}:${effectiveDocLang}:${theme}`}
                ref={mdBodyRef}
                className="md-body"
                dir={effectiveDocDir}
                onClick={handleDocClick}
                dangerouslySetInnerHTML={{ __html: html }}
              />
            )}
          </article>
        </div>
      )}
    </div>
  );
}
