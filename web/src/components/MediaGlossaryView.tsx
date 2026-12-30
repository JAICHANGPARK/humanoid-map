import { useMemo, useState } from 'react';
import { Download, ExternalLink, Search } from 'lucide-react';
import type {
  Glossary30LangFile,
  GlossaryRecord,
  LocaleMeta,
  MediaChannelRecord,
} from '../types/data';
import { downloadCsv } from '../utils/exportData';
import { extractDomain } from '../utils/urlMeta';

interface MediaGlossaryViewProps {
  media: MediaChannelRecord[];
  glossary: GlossaryRecord[];
  glossary30: Glossary30LangFile;
  locales: LocaleMeta[];
  locale: string;
  countryName: (cc: string, fallbackEn?: string) => string;
  t: (key: string, fallback?: string) => string;
}

export function MediaGlossaryView({
  media,
  glossary,
  glossary30,
  locales,
  locale,
  countryName,
  t,
}: MediaGlossaryViewProps) {
  const [mediaCat, setMediaCat] = useState('ALL');
  const [mediaQuery, setMediaQuery] = useState('');
  const [mediaLimit, setMediaLimit] = useState(48);

  const [termCat, setTermCat] = useState('ALL');
  const [termQuery, setTermQuery] = useState('');
  const [termLimit, setTermLimit] = useState(48);

  const [matrixTerm, setMatrixTerm] = useState<string>('cheetaroid');

  const mediaCats = useMemo(() => Array.from(new Set(media.map((m) => m.category))).sort(), [media]);
  const filteredMedia = useMemo(() => {
    const q = mediaQuery.trim().toLowerCase();
    return media.filter((m) => {
      if (mediaCat !== 'ALL' && m.category !== mediaCat) return false;
      if (!q) return true;
      return `${m.name} ${m.platform} ${m.notes} ${countryName(m.country_code)}`.toLowerCase().includes(q);
    });
  }, [media, mediaCat, mediaQuery, countryName]);

  const termCats = useMemo(() => Array.from(new Set(glossary.map((g) => g.category))).sort(), [glossary]);
  const filteredTerms = useMemo(() => {
    const q = termQuery.trim().toLowerCase();
    return glossary.filter((g) => {
      if (termCat !== 'ALL' && g.category !== termCat) return false;
      if (!q) return true;
      return `${g.term_en} ${g.term_ko} ${g.definition_en} ${g.definition_ko} ${g.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [glossary, termCat, termQuery]);

  const termKeys30 = Object.keys(glossary30.terms || {});
  const matrixTranslations = glossary30.terms?.[matrixTerm] || {};

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('nav_glossary', 'Glossary')}</h1>
            <p className="page-subtitle">
              {t('glossary_title', 'Glossary')}: <span className="num">{glossary.length}</span> ·{' '}
              {t('media_conferences', 'Channels and conferences')}: <span className="num">{media.length}</span>
            </p>
          </div>
          <button
            type="button"
            className="export-btn"
            onClick={() => downloadCsv('humanoid-map-glossary.csv', filteredTerms)}
          >
            <Download size={14} /> {t('export_csv', 'Export CSV')}
          </button>
        </div>

        <section style={{ marginBottom: 40 }}>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('terminology_matrix', '30-language terminology table')}
            </h2>
            <select
              className="native-select"
              style={{ width: 280 }}
              value={matrixTerm}
              onChange={(e) => setMatrixTerm(e.target.value)}
            >
              {termKeys30.map((k) => (
                <option key={k} value={k}>
                  {glossary30.terms[k]?.[locale] || glossary30.terms[k]?.en || k} ({k})
                </option>
              ))}
            </select>
          </div>

          <div className="matrix-grid">
            {locales.map((l) => (
              <div
                key={l.code}
                className={`matrix-cell ${l.code === locale ? 'current' : ''}`}
                dir={l.dir}
              >
                <span style={{ color: 'var(--text-muted)' }}>
                  {l.name_native} ({l.code}){l.dir === 'rtl' ? ' · RTL' : ''}
                </span>
                <strong style={{ fontSize: 'var(--text-body)' }}>
                  {matrixTranslations[l.code] || ''}
                </strong>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('glossary_title', 'Glossary')} ({filteredTerms.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="search-wrap" style={{ minWidth: 230 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  className="text-input"
                  placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                  value={termQuery}
                  onChange={(e) => { setTermQuery(e.target.value); setTermLimit(48); }}
                />
              </div>
              <select
                className="native-select"
                style={{ width: 170 }}
                value={termCat}
                onChange={(e) => { setTermCat(e.target.value); setTermLimit(48); }}
              >
                <option value="ALL">{t('all_categories', 'All categories')}</option>
                {termCats.map((c) => (
                  <option key={c} value={c}>{c.replaceAll('_', ' ')}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="dir-grid">
            {filteredTerms.slice(0, termLimit).map((g) => (
              <article key={g.id} className="dir-item">
                <h3 className="dir-item-title">
                  {glossary30.terms?.[g.id]?.[locale] || (locale === 'ko' ? g.term_ko : g.term_en)}
                </h3>
                <div className="dir-item-meta">
                  {locale === 'ko' ? g.term_en : g.term_ko} · {g.category} ·{' '}
                  {g.is_standard_iso ? `ISO: ${g.iso_ref}` : t('domain_regional_term', 'Domain / regional term')}
                </div>
                <p className="dir-item-body">
                  {locale === 'ko' ? g.definition_ko : g.definition_en}
                </p>
                {g.regional_note && (
                  <p className="dir-item-meta" style={{ lineHeight: 1.5, margin: '4px 0 0' }}>
                    {g.regional_note}
                  </p>
                )}
                {glossary30.terms?.[g.id] && (
                  <div>
                    <button
                      type="button"
                      className="text-action"
                      onClick={() => setMatrixTerm(g.id)}
                    >
                      {t('view_30_langs', 'Compare 30 languages')}
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
          {filteredTerms.length > termLimit && (
            <div className="pagination-bar pagination-bar-flush">
              <span>{t('showing_items', 'Showing')} {Math.min(termLimit, filteredTerms.length)} {t('of_total', 'of')} {filteredTerms.length}</span>
              <button type="button" className="export-btn" onClick={() => setTermLimit((n) => n + 48)}>
                {t('show_more', 'Show more')} (+48)
              </button>
            </div>
          )}
        </section>

        <section>
          <div className="filter-bar" style={{ justifyContent: 'space-between' }}>
            <h2 className="section-heading" style={{ margin: 0 }}>
              {t('media_conferences', 'Channels and conferences')} ({filteredMedia.length})
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
              <div className="search-wrap" style={{ minWidth: 210 }}>
                <Search size={15} aria-hidden="true" />
                <input
                  type="text"
                  className="text-input"
                  placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
                  value={mediaQuery}
                  onChange={(e) => { setMediaQuery(e.target.value); setMediaLimit(48); }}
                />
              </div>
              <select
                className="native-select"
                style={{ width: 190 }}
                value={mediaCat}
                onChange={(e) => { setMediaCat(e.target.value); setMediaLimit(48); }}
              >
                <option value="ALL">{t('all', 'All')}</option>
                {mediaCats.map((c) => (
                  <option key={c} value={c}>
                    {c.replaceAll('_', ' ')}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="export-btn"
                onClick={() => downloadCsv('humanoid-map-media.csv', filteredMedia)}
              >
                <Download size={14} /> {t('export_csv', 'Export CSV')}
              </button>
            </div>
          </div>

          <div className="dir-grid">
            {filteredMedia.slice(0, mediaLimit).map((m) => (
              <a
                key={m.id}
                href={m.url}
                target="_blank"
                rel="noreferrer"
                className="dir-item"
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                <h3 className="dir-item-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span>{m.name}</span>
                  <ExternalLink size={14} color="var(--text-muted)" />
                </h3>
                <div className="dir-item-meta">
                  {m.platform}, {countryName(m.country_code)}, {m.language} · <span className="source-domain">{extractDomain(m.url)}</span>
                </div>
                <p className="dir-item-body">{m.notes}</p>
              </a>
            ))}
          </div>
          {filteredMedia.length > mediaLimit && (
            <div className="pagination-bar pagination-bar-flush">
              <span>{t('showing_items', 'Showing')} {Math.min(mediaLimit, filteredMedia.length)} {t('of_total', 'of')} {filteredMedia.length}</span>
              <button type="button" className="export-btn" onClick={() => setMediaLimit((n) => n + 48)}>
                {t('show_more', 'Show more')} (+48)
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
