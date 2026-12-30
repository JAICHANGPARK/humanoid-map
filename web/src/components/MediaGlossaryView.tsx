import { useMemo, useState } from 'react';
import { ExternalLink, Languages, Search } from 'lucide-react';
import type {
  Glossary30LangFile,
  GlossaryRecord,
  LocaleMeta,
  MediaChannelRecord,
} from '../types/data';

interface MediaGlossaryViewProps {
  media: MediaChannelRecord[];
  glossary: GlossaryRecord[];
  glossary30: Glossary30LangFile;
  locales: LocaleMeta[];
  locale: string;
  t: (key: string, fallback?: string) => string;
}

export function MediaGlossaryView({
  media,
  glossary,
  glossary30,
  locales,
  locale,
  t,
}: MediaGlossaryViewProps) {
  const [mediaCat, setMediaCat] = useState('ALL');
  const [termQuery, setTermQuery] = useState('');
  const [matrixTerm, setMatrixTerm] = useState<string>('cheetaroid');

  const mediaCats = useMemo(() => Array.from(new Set(media.map((m) => m.category))).sort(), [media]);
  const filteredMedia = useMemo(
    () => media.filter((m) => mediaCat === 'ALL' || m.category === mediaCat),
    [media, mediaCat]
  );

  const filteredTerms = useMemo(() => {
    const q = termQuery.trim().toLowerCase();
    return glossary.filter((g) => {
      if (!q) return true;
      return `${g.term_en} ${g.term_ko} ${g.definition_en} ${g.definition_ko} ${g.category}`
        .toLowerCase()
        .includes(q);
    });
  }, [glossary, termQuery]);

  const termKeys30 = Object.keys(glossary30.terms || {});
  const matrixTranslations = glossary30.terms?.[matrixTerm] || {};

  return (
    <div className="page-scroll">
      <div className="page-inner">
        <div className="page-header">
          <div>
            <h1 className="page-title">
              {t('layer_media', 'Media & YouTube')} &amp; {t('glossary_title', 'Robotics Glossary')}
            </h1>
            <p className="page-subtitle">
              {media.length} global YouTube channels, podcasts, newsletters, conferences &amp; {glossary.length} core
              robotics terms with 30-language matrix.
            </p>
          </div>
        </div>

        {/* 30-Language Interactive Translation Matrix */}
        <div className="card" style={{ marginBottom: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <h2 className="card-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Languages size={18} color="var(--accent)" />
              30-Language Live Terminology Matrix
            </h2>
            <select className="dock-select" style={{ width: 250 }} value={matrixTerm} onChange={(e) => setMatrixTerm(e.target.value)}>
              {termKeys30.map((k) => (
                <option key={k} value={k}>
                  {glossary30.terms[k]?.en || k} ({k})
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
              gap: 8,
              marginTop: 6,
            }}
          >
            {locales.map((l) => (
              <div
                key={l.code}
                className="mini-card"
                dir={l.dir}
                style={{
                  borderColor: l.code === locale ? 'rgba(56, 189, 248, 0.55)' : undefined,
                  background: l.code === locale ? 'rgba(56, 189, 248, 0.1)' : undefined,
                }}
              >
                <div className="mini-card-meta" style={{ justifyContent: 'space-between' }}>
                  <span>
                    <strong className="mono">{l.code}</strong> · {l.name_native}
                  </span>
                  {l.dir === 'rtl' && <span className="rtl-badge">RTL</span>}
                </div>
                <strong style={{ fontSize: '0.84rem' }}>{matrixTranslations[l.code] || '—'}</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Full Glossary */}
        <div className="page-header" style={{ marginBottom: 14 }}>
          <h2 className="card-title" style={{ fontSize: '1.25rem' }}>
            Robotics Taxonomy &amp; Glossary ({filteredTerms.length})
          </h2>
          <div className="search-box" style={{ minWidth: 250 }}>
            <Search size={14} />
            <input
              type="text"
              className="search-input"
              placeholder="Search robot, humanoid, 치타로이드..."
              value={termQuery}
              onChange={(e) => setTermQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="grid-3" style={{ marginBottom: 32 }}>
          {filteredTerms.map((g) => (
            <div key={g.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <span className="badge">{g.category}</span>
                {g.is_standard_iso ? (
                  <span className="badge emerald">ISO: {g.iso_ref}</span>
                ) : (
                  <span className="badge amber">Non-ISO / Domain Term</span>
                )}
              </div>
              <h3 className="card-title">
                {g.term_en}
                <div style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 500, marginTop: 2 }}>
                  {g.term_ko}
                </div>
              </h3>
              <p style={{ margin: 0, fontSize: '0.79rem', color: 'var(--text-secondary)', lineHeight: 1.48 }}>
                {locale === 'ko' ? g.definition_ko : g.definition_en}
              </p>
              {g.regional_note && (
                <div className="callout" style={{ padding: '8px 10px', fontSize: '0.74rem' }}>
                  {g.regional_note}
                </div>
              )}
              {glossary30.terms?.[g.id] && (
                <button
                  type="button"
                  className="badge cyan"
                  style={{ cursor: 'pointer', alignSelf: 'flex-start' }}
                  onClick={() => setMatrixTerm(g.id)}
                >
                  View in 30 languages
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Media Hub */}
        <div className="page-header" style={{ marginBottom: 14 }}>
          <h2 className="card-title" style={{ fontSize: '1.25rem' }}>
            YouTube, Podcasts, Newsletters &amp; Conferences ({filteredMedia.length})
          </h2>
          <div className="tab-pills">
            <button type="button" className={`tab-pill ${mediaCat === 'ALL' ? 'active' : ''}`} onClick={() => setMediaCat('ALL')}>
              All
            </button>
            {mediaCats.map((c) => (
              <button key={c} type="button" className={`tab-pill ${mediaCat === c ? 'active' : ''}`} onClick={() => setMediaCat(c)}>
                {c.replaceAll('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filteredMedia.map((m) => (
            <a key={m.id} href={m.url} target="_blank" rel="noreferrer" className="card" style={{ color: 'inherit', textDecoration: 'none' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="badge violet">{m.platform}</span>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  {m.country_code} · {m.language}
                </span>
              </div>
              <h3 className="card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span>{m.name}</span>
                <ExternalLink size={13} color="var(--text-muted)" />
              </h3>
              <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {m.notes}
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
