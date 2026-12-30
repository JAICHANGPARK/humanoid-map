import { useMemo, useState } from 'react';
import { Download, ExternalLink, Search } from 'lucide-react';
import type { NewsRecord } from '../types/data';
import { downloadCsv, downloadJson } from '../utils/exportData';

interface NewsViewProps {
  news: NewsRecord[];
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

const LANG_LABELS: Record<string, string> = {
  ALL: 'All',
  en: 'English',
  ko: '한국어',
  ja: '日本語',
  de: 'Deutsch',
};

const CAT_LABELS: Record<string, string> = {
  ALL: 'All',
  product_launch: 'Product launch',
  funding_market: 'Funding & market',
  research_ai: 'Research & AI',
  policy_safety: 'Policy & safety',
  industry_deployment: 'Industry deployment',
};

export function NewsView({ news, countryName, formatNumber, t }: NewsViewProps) {
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('ALL');
  const [cat, setCat] = useState('ALL');
  const [publisher, setPublisher] = useState('ALL');
  const [feedType, setFeedType] = useState('ALL');
  const [limit, setLimit] = useState(40);

  const publishers = useMemo(
    () => Array.from(new Set(news.map((n) => n.source_name))).sort((a, b) => a.localeCompare(b)),
    [news]
  );

  const langs = useMemo(
    () => Array.from(new Set(news.map((n) => n.language))).sort(),
    [news]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return news.filter((n) => {
      if (lang !== 'ALL' && n.language !== lang) return false;
      if (cat !== 'ALL' && n.category !== cat) return false;
      if (publisher !== 'ALL' && n.source_name !== publisher) return false;
      if (feedType !== 'ALL' && n.feed_type !== feedType) return false;
      if (
        q &&
        !`${n.title} ${n.summary} ${n.source_name} ${n.source_domain} ${countryName(n.country_code)}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [news, query, lang, cat, publisher, feedType, countryName]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('news_title', 'Global Humanoid News')}</h1>
            <p className="page-subtitle">
              <span className="num">{formatNumber(news.length)}</span> articles ·{' '}
              <span className="num">{formatNumber(publishers.length)}</span> publishers ·{' '}
              {langs.map((l) => LANG_LABELS[l] || l).join(', ')}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="export-btn"
              onClick={() => downloadCsv('humanoid-map-news.csv', filtered)}
            >
              <Download size={14} /> {t('export_csv', 'Export CSV')}
            </button>
            <button
              type="button"
              className="export-btn"
              onClick={() => downloadJson('humanoid-map-news.json', filtered)}
            >
              <Download size={14} /> {t('export_json', 'Export JSON')}
            </button>
          </div>
        </div>

        <p className="note-line">
          Aggregated from direct robotics/science publisher RSS (IEEE Spectrum, The Robot Report, MIT News, Robohub,
          NVIDIA Blog, Robotics &amp; Automation News, ScienceDaily) and multi-language Google News RSS. Every article
          explicitly names its publisher and source domain.
        </p>

        <div className="filter-bar">
          <div className="search-wrap" style={{ minWidth: 240, flex: '1 1 240px', maxWidth: 340 }}>
            <Search size={15} aria-hidden="true" />
            <input
              type="text"
              className="text-input"
              placeholder={t('search_placeholder', 'Search robots, labs, countries...')}
              value={query}
              onChange={(e) => { setQuery(e.target.value); setLimit(40); }}
            />
          </div>

          <div className="segmented" role="group" aria-label={t('language', 'Language')}>
            {['ALL', ...langs].map((l) => (
              <button
                key={l}
                type="button"
                className={`seg-btn ${lang === l ? 'active' : ''}`}
                onClick={() => { setLang(l); setLimit(40); }}
              >
                {l === 'ALL' ? t('all', 'All') : LANG_LABELS[l] || l}
              </button>
            ))}
          </div>

          <select
            className="native-select"
            style={{ width: 175 }}
            value={cat}
            onChange={(e) => { setCat(e.target.value); setLimit(40); }}
          >
            {Object.entries(CAT_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {k === 'ALL' ? t('all_categories', 'All categories') : v}
              </option>
            ))}
          </select>

          <select
            className="native-select"
            style={{ width: 205 }}
            value={publisher}
            onChange={(e) => { setPublisher(e.target.value); setLimit(40); }}
          >
            <option value="ALL">{t('all_publishers', 'All publishers')} ({publishers.length})</option>
            {publishers.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <select
            className="native-select"
            style={{ width: 145 }}
            value={feedType}
            onChange={(e) => { setFeedType(e.target.value); setLimit(40); }}
          >
            <option value="ALL">{t('all', 'All')}</option>
            <option value="direct_rss">{t('direct_article', 'Direct RSS')}</option>
            <option value="news_aggregator">Google News</option>
          </select>
        </div>

        <div className="dir-grid">
          {filtered.slice(0, limit).map((n) => (
            <article key={n.id} className="dir-item">
              <div className="news-meta-row">
                <span className={`source-chip ${n.feed_type === 'direct_rss' ? 'direct' : ''}`}>
                  <strong>{n.source_name}</strong>
                  <span className="source-domain">{n.source_domain}</span>
                </span>
                <span className="dir-item-meta num">
                  {n.published_at} · {LANG_LABELS[n.language] || n.language}
                </span>
              </div>
              <h2 className="dir-item-title">
                <a href={n.url} target="_blank" rel="noreferrer">
                  {n.title} <ExternalLink size={13} style={{ verticalAlign: 'middle' }} />
                </a>
              </h2>
              {n.summary && <p className="dir-item-body">{n.summary}</p>}
              <div className="dir-item-meta">
                {CAT_LABELS[n.category] || n.category} · {countryName(n.country_code)}
                {n.feed_type === 'direct_rss' ? ` · ${t('direct_article', 'Direct RSS')}` : ' · via Google News'}
              </div>
            </article>
          ))}
        </div>

        {filtered.length > limit && (
          <div className="pagination-bar pagination-bar-flush">
            <span>Showing {Math.min(limit, filtered.length)} of {formatNumber(filtered.length)}</span>
            <button type="button" className="export-btn" onClick={() => setLimit((prev) => prev + 40)}>
              {t('show_more', 'Show more')} (+40)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
