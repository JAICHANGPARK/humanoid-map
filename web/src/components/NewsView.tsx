import { useEffect, useMemo, useState } from 'react';
import { Download, ExternalLink, Search } from 'lucide-react';
import type { NewsRecord } from '../types/data';
import { downloadCsv, downloadJson } from '../utils/exportData';
import { DonutChart, StackedColumnChart } from './Charts';

interface NewsViewProps {
  news: NewsRecord[];
  locale?: string;
  countryName: (cc: string, fallbackEn?: string) => string;
  formatNumber: (n: number) => string;
  t: (key: string, fallback?: string) => string;
}

const NEWS_CAT_COLOR: Record<string, string> = {
  product_launch: '#1D4ED8',
  policy_safety: '#4338CA',
  research_ai: '#6D28D9',
  industry_deployment: '#0F766E',
  funding_market: '#C2410C',
};

const NEWS_DONUT_PALETTE = ['#1D4ED8', '#0F766E', '#6D28D9', '#C2410C', '#B45309', '#BE123C', '#0284C7', '#64748B'];

const LANG_LABELS: Record<string, string> = {
  ALL: 'All',
  en: 'English',
  ko: '한국어',
  zh: '中文',
  ja: '日本語',
  de: 'Deutsch',
  fr: 'Français',
};

const CAT_META: { id: string; key: string; fallback: string }[] = [
  { id: 'ALL', key: 'all', fallback: 'All' },
  { id: 'product_launch', key: 'news_cat_product', fallback: 'Product launch' },
  { id: 'funding_market', key: 'news_cat_funding', fallback: 'Funding & market' },
  { id: 'research_ai', key: 'news_cat_research', fallback: 'Research & AI' },
  { id: 'policy_safety', key: 'news_cat_policy', fallback: 'Policy & safety' },
  { id: 'industry_deployment', key: 'news_cat_deployment', fallback: 'Industry deployment' },
];

function NewsCoverImage({
  url,
  alt,
  className,
  wrapClassName,
}: {
  url?: string;
  alt: string;
  className: string;
  wrapClassName: string;
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [url]);
  if (!url || failed) return null;
  return (
    <div className={wrapClassName}>
      <img
        src={url}
        alt={alt}
        className={className}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

export function NewsView({ news, locale = 'en', countryName, formatNumber, t }: NewsViewProps) {
  const isKo = locale.startsWith('ko');
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('ALL');
  const [cat, setCat] = useState('ALL');
  const [publisher, setPublisher] = useState('ALL');
  const [feedType, setFeedType] = useState('ALL');
  const [onlyWithImages, setOnlyWithImages] = useState(false);
  const [limit, setLimit] = useState(40);
  const [trendMode, setTrendMode] = useState<'14d' | 'monthly'>('14d');
  const [donutMode, setDonutMode] = useState<'category' | 'language' | 'country'>('category');

  const publishers = useMemo(
    () => Array.from(new Set(news.map((n) => n.source_name))).sort((a, b) => a.localeCompare(b)),
    [news]
  );

  const langs = useMemo(
    () => Array.from(new Set(news.map((n) => n.language))).sort(),
    [news]
  );

  const totalWithImages = useMemo(
    () => news.filter((n) => Boolean(n.image_url)).length,
    [news]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return news.filter((n) => {
      if (lang !== 'ALL' && n.language !== lang) return false;
      if (cat !== 'ALL' && n.category !== cat) return false;
      if (publisher !== 'ALL' && n.source_name !== publisher) return false;
      if (feedType !== 'ALL' && n.feed_type !== feedType) return false;
      if (onlyWithImages && !n.image_url) return false;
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
  }, [news, query, lang, cat, publisher, feedType, onlyWithImages, countryName]);

  // Showcase up to 6 recent visual stories at top (prefer direct article photos first)
  const featured = useMemo(() => {
    const directWithImg = filtered.filter((n) => n.image_url && n.image_source === 'article');
    const matchedWithImg = filtered.filter((n) => n.image_url && n.image_source !== 'article');
    return [...directWithImg, ...matchedWithImg].slice(0, 6);
  }, [filtered]);

  const featuredIds = useMemo(() => new Set(featured.map((f) => f.id)), [featured]);
  const feedItems = useMemo(
    () => filtered.filter((n) => !featuredIds.has(n.id)),
    [filtered, featuredIds]
  );

  const catLabel = (c: string) => {
    const found = CAT_META.find((m) => m.id === c);
    return found ? t(found.key, found.fallback) : c;
  };

  const newsTrendBuckets = useMemo(() => {
    const cats = ['product_launch', 'policy_safety', 'research_ai', 'industry_deployment', 'funding_market'];
    const map = new Map<string, Record<string, number>>();
    for (const n of news) {
      const ds = (n.published_at || '').slice(0, 10);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ds)) continue;
      const key = trendMode === '14d' ? ds : ds.slice(0, 7);
      const bucket = map.get(key) || {
        product_launch: 0,
        policy_safety: 0,
        research_ai: 0,
        industry_deployment: 0,
        funding_market: 0,
      };
      if (cats.includes(n.category)) bucket[n.category] += 1;
      map.set(key, bucket);
    }
    const sorted = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
    const sliced = trendMode === '14d' ? sorted.slice(-14) : sorted.slice(-12);
    return sliced.map(([k, v]) => ({
      id: k,
      label: trendMode === '14d' ? k.slice(5).replace('-', '/') : k.slice(2),
      sublabel: k,
      values: v,
    }));
  }, [news, trendMode]);

  const newsDonutItems = useMemo(() => {
    const counts = new Map<string, number>();
    if (donutMode === 'category') {
      for (const n of news) counts.set(n.category, (counts.get(n.category) || 0) + 1);
      return [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v]) => ({
          id: k,
          label: catLabel(k),
          value: v,
          color: NEWS_CAT_COLOR[k] || '#64748B',
        }));
    }
    if (donutMode === 'language') {
      for (const n of news) counts.set(n.language, (counts.get(n.language) || 0) + 1);
      return [...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([k, v], i) => ({
          id: k,
          label: LANG_LABELS[k] || k,
          value: v,
          color: NEWS_DONUT_PALETTE[i % NEWS_DONUT_PALETTE.length],
        }));
    }
    for (const n of news) {
      const cc = n.country_code || 'OTHER';
      counts.set(cc, (counts.get(cc) || 0) + 1);
    }
    const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const top = entries.slice(0, 7);
    const rest = entries.slice(7).reduce((s, [, v]) => s + v, 0);
    const items = top.map(([k, v], i) => ({
      id: k,
      label: k === 'OTHER' ? (isKo ? '기타' : 'Other') : countryName(k),
      value: v,
      color: NEWS_DONUT_PALETTE[i % NEWS_DONUT_PALETTE.length],
    }));
    if (rest > 0) {
      items.push({ id: '__other__', label: isKo ? '기타' : 'Other', value: rest, color: '#64748B' });
    }
    return items;
  }, [news, donutMode, isKo, countryName]);

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-h1">{t('news_title', 'Global Humanoid News')}</h1>
            <p className="page-subtitle">
              <span className="num">{formatNumber(news.length)}</span> {t('unit_articles', 'articles')} ·{' '}
              <span className="num">{formatNumber(totalWithImages)}</span> {t('unit_photos', 'photos')} ·{' '}
              <span className="num">{formatNumber(publishers.length)}</span> {t('unit_publishers', 'publishers')} ·{' '}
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
          {t(
            'news_source_note',
            'Aggregated from direct robotics and science publisher RSS feeds and multi-language Google News RSS. Every article names its publisher and source domain.'
          )}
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
            {CAT_META.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id === 'ALL' ? t('all_categories', 'All categories') : t(m.key, m.fallback)}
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

          <label className="news-toggle-check">
            <input
              type="checkbox"
              checked={onlyWithImages}
              onChange={(e) => { setOnlyWithImages(e.target.checked); setLimit(40); }}
            />
            <span>{t('with_images', 'With images')}</span>
          </label>
        </div>

        {/* News Analytics: Coverage Volume + Category/Language/Country Donut */}
        <div className="chart-grid-two" style={{ marginBottom: 26 }}>
          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '뉴스 보도량 추이' : 'News coverage volume'}
              </h2>
              <div className="segmented" role="group" aria-label="Coverage timeframe">
                <button
                  type="button"
                  className={`seg-btn ${trendMode === '14d' ? 'active' : ''}`}
                  onClick={() => setTrendMode('14d')}
                >
                  {isKo ? '최근 14일' : '14D'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${trendMode === 'monthly' ? 'active' : ''}`}
                  onClick={() => setTrendMode('monthly')}
                >
                  {isKo ? '월별' : 'Monthly'}
                </button>
              </div>
            </div>
            <StackedColumnChart
              categories={newsTrendBuckets.map((b) => ({
                id: b.id,
                label: b.label,
                sublabel: b.sublabel,
              }))}
              series={[
                { id: 'product_launch', label: catLabel('product_launch'), color: NEWS_CAT_COLOR.product_launch, values: newsTrendBuckets.map((b) => b.values.product_launch) },
                { id: 'policy_safety', label: catLabel('policy_safety'), color: NEWS_CAT_COLOR.policy_safety, values: newsTrendBuckets.map((b) => b.values.policy_safety) },
                { id: 'research_ai', label: catLabel('research_ai'), color: NEWS_CAT_COLOR.research_ai, values: newsTrendBuckets.map((b) => b.values.research_ai) },
                { id: 'industry_deployment', label: catLabel('industry_deployment'), color: NEWS_CAT_COLOR.industry_deployment, values: newsTrendBuckets.map((b) => b.values.industry_deployment) },
                { id: 'funding_market', label: catLabel('funding_market'), color: NEWS_CAT_COLOR.funding_market, values: newsTrendBuckets.map((b) => b.values.funding_market) },
              ]}
              totalLabel={t('total_label', 'Total')}
              height={226}
              ariaLabel={isKo ? '뉴스 보도량 추이' : 'News coverage volume'}
            />
          </section>

          <section className="chart-card">
            <div className="chart-head">
              <h2 className="section-heading" style={{ margin: 0 }}>
                {isKo ? '뉴스 구성' : 'News breakdown'}
              </h2>
              <div className="segmented" role="group" aria-label="News breakdown">
                <button
                  type="button"
                  className={`seg-btn ${donutMode === 'category' ? 'active' : ''}`}
                  onClick={() => setDonutMode('category')}
                >
                  {isKo ? '카테고리' : 'Category'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${donutMode === 'language' ? 'active' : ''}`}
                  onClick={() => setDonutMode('language')}
                >
                  {isKo ? '언어' : 'Language'}
                </button>
                <button
                  type="button"
                  className={`seg-btn ${donutMode === 'country' ? 'active' : ''}`}
                  onClick={() => setDonutMode('country')}
                >
                  {isKo ? '국가' : 'Country'}
                </button>
              </div>
            </div>
            <DonutChart
              items={newsDonutItems}
              centerValue={formatNumber(news.length)}
              centerLabel={isKo ? '기사' : 'Articles'}
              activeId={donutMode === 'category' ? cat : donutMode === 'language' ? lang : null}
              onSelect={(id) => {
                if (id === '__other__' || id === 'OTHER') return;
                if (donutMode === 'category') {
                  setCat((prev) => (prev === id ? 'ALL' : id));
                  setLimit(40);
                } else if (donutMode === 'language') {
                  setLang((prev) => (prev === id ? 'ALL' : id));
                  setLimit(40);
                }
              }}
              ariaLabel={isKo ? '뉴스 구성' : 'News breakdown'}
            />
          </section>
        </div>

        {/* Featured Visual Stories (Top 6 with verified photography) */}
        {featured.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2 className="section-heading">{t('featured_stories', 'Featured stories')}</h2>
            <div className="news-featured-grid">
              {featured.map((n) => (
                <article key={n.id} className="news-featured-card">
                  <a href={n.url} target="_blank" rel="noreferrer" className="news-featured-link">
                    <NewsCoverImage
                      url={n.image_url}
                      alt={n.title}
                      wrapClassName="news-featured-media"
                      className="news-featured-img"
                    />
                  </a>
                  <div className="news-featured-body">
                    <div className="news-meta-row">
                      <span className={`source-chip ${n.feed_type === 'direct_rss' ? 'direct' : ''}`}>
                        <strong>{n.source_name}</strong>
                      </span>
                      <span className="dir-item-meta num">{n.published_at}</span>
                    </div>
                    <h3 className="news-featured-title">
                      <a href={n.url} target="_blank" rel="noreferrer">
                        {n.title} <ExternalLink size={12} style={{ verticalAlign: 'middle' }} />
                      </a>
                    </h3>
                    {n.summary && <p className="news-featured-summary">{n.summary}</p>}
                    <div className="dir-item-meta">
                      {catLabel(n.category)} · {countryName(n.country_code)}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Main News Feed (with right-aligned crisp thumbnails where available) */}
        <div className="dir-grid">
          {feedItems.slice(0, limit).map((n) => (
            <article key={n.id} className="dir-item">
              <div className="news-card-split">
                <div className="news-card-text">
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
                    {catLabel(n.category)} · {countryName(n.country_code)}
                    {n.feed_type === 'direct_rss' ? ` · ${t('direct_article', 'Direct RSS')}` : ' · via Google News'}
                  </div>
                </div>
                {n.image_url && (
                  <a href={n.url} target="_blank" rel="noreferrer" className="news-thumb-link" aria-label={n.title}>
                    <NewsCoverImage
                      url={n.image_url}
                      alt={n.title}
                      wrapClassName="news-thumb-wrap"
                      className="news-thumb-img"
                    />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {feedItems.length > limit && (
          <div className="pagination-bar pagination-bar-flush">
            <span>{t('showing_items', 'Showing')} {Math.min(limit, feedItems.length)} {t('of_total', 'of')} {formatNumber(feedItems.length)}</span>
            <button type="button" className="export-btn" onClick={() => setLimit((prev) => prev + 40)}>
              {t('show_more', 'Show more')} (+40)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
