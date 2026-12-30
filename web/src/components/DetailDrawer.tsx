import { ExternalLink, MapPin, X } from 'lucide-react';
import {
  LAYER_META,
  type HumanoidDatasetBundle,
  type SelectedEntity,
} from '../types/data';

interface DetailDrawerProps {
  selected: SelectedEntity | null;
  data: HumanoidDatasetBundle;
  onClose: () => void;
  onSelect: (entity: SelectedEntity) => void;
  formatNumber: (n: number) => string;
  formatUSD: (m: number | null) => string;
  t: (key: string, fallback?: string) => string;
}

export function DetailDrawer({
  selected,
  data,
  onClose,
  onSelect,
  formatNumber,
  formatUSD,
  t,
}: DetailDrawerProps) {
  if (!selected) return null;

  const meta = LAYER_META[selected.layer];

  const focusCountry = (cc: string) => {
    const c = data.countries.find((x) => x.country_code === cc);
    if (c) {
      onSelect({ layer: 'country', id: c.country_code, lat: c.lat, lng: c.lng, country_code: c.country_code });
    }
  };

  if (selected.layer === 'country') {
    const c = data.countries.find((x) => x.country_code === selected.id);
    if (!c) return null;
    const robots = data.robots.filter((r) => r.country_code === c.country_code);
    const insts = data.institutions.filter((i) => i.country_code === c.country_code);
    const repos = data.opensource.filter((o) => o.country_code === c.country_code);
    const invs = data.investments.filter((x) => x.country_code === c.country_code);
    const pols = data.policies.filter((p) => p.country_code === c.country_code);
    const media = data.media.filter((m) => m.country_code === c.country_code);

    return (
      <aside className="drawer" aria-label="Country dossier">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow" style={{ color: meta.color }}>
              <span className="dot" style={{ background: meta.color }} />
              {t(meta.labelKey, meta.fallbackLabel)} · {c.country_code}
            </div>
            <h2 className="drawer-title">
              {c.name_en} {c.native_name && c.native_name !== c.name_en ? `(${c.native_name})` : ''}
            </h2>
            <p className="drawer-sub">
              {c.region} · {c.market_tier}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="stat-grid">
            <div className="stat-box">
              <div className="stat-label">Humanoid Papers</div>
              <div className="stat-value" style={{ color: '#38bdf8' }}>
                {formatNumber(c.humanoid_works_2020_2026)}
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Tracked Funding</div>
              <div className="stat-value" style={{ color: '#fb7185' }}>
                {c.tracked_funding_usd_m > 0 ? formatUSD(c.tracked_funding_usd_m) : '—'}
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Locomotion Papers</div>
              <div className="stat-value">{formatNumber(c.locomotion_works_2020_2026)}</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Manipulation Papers</div>
              <div className="stat-value">{formatNumber(c.manipulation_works_2020_2026)}</div>
            </div>
          </div>

          <div className="tag-row">
            {c.flagship_initiatives.map((init) => (
              <span key={init} className="badge cyan">
                {init}
              </span>
            ))}
          </div>

          {robots.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Robots ({robots.length})</h3>
              <div className="mini-list">
                {robots.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="mini-card clickable"
                    onClick={() =>
                      onSelect({ layer: 'robot_oem', id: r.id, lat: r.lat, lng: r.lng, country_code: r.country_code })
                    }
                    style={{ textAlign: 'start' }}
                  >
                    <strong>{r.name}</strong>
                    <div className="mini-card-meta">
                      <span>{r.company}</span>
                      <span>{r.form_factor.replaceAll('_', ' ')}</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {insts.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Mapped Universities & Labs ({insts.length})</h3>
              <div className="mini-list">
                {insts.slice(0, 8).map((i) => (
                  <button
                    key={i.openalex_id}
                    type="button"
                    className="mini-card clickable"
                    onClick={() =>
                      onSelect({
                        layer: 'institution',
                        id: i.openalex_id,
                        lat: i.lat,
                        lng: i.lng,
                        country_code: i.country_code,
                      })
                    }
                    style={{ textAlign: 'start' }}
                  >
                    <strong>{i.name}</strong>
                    <div className="mini-card-meta">
                      <span>{i.city}</span>
                      <span className="mono">{formatNumber(i.humanoid_works_2020_2026)} papers</span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )}

          {repos.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Open Source ({repos.length})</h3>
              <div className="mini-list">
                {repos.map((o) => (
                  <a key={o.id} className="mini-card clickable" href={o.repo_url} target="_blank" rel="noreferrer">
                    <strong>{o.name}</strong>
                    <div className="mini-card-meta">
                      <span>{o.org}</span>
                      <span>{o.license}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {invs.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Investments ({invs.length})</h3>
              <div className="mini-list">
                {invs.map((inv) => (
                  <div key={inv.id} className="mini-card">
                    <strong>{inv.entity}</strong>
                    <div className="mini-card-meta">
                      <span>{inv.round_type}</span>
                      <span className="mono">{formatUSD(inv.amount_usd_m)}</span>
                      <span>{inv.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {pols.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Policies & Standards ({pols.length})</h3>
              <div className="mini-list">
                {pols.map((p) => (
                  <a key={p.id} className="mini-card clickable" href={p.source_url} target="_blank" rel="noreferrer">
                    <strong>{p.title}</strong>
                    <div className="mini-card-meta">
                      <span>{p.year}</span>
                      <span>{p.status}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          {media.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Media & Conferences ({media.length})</h3>
              <div className="mini-list">
                {media.slice(0, 6).map((m) => (
                  <a key={m.id} className="mini-card clickable" href={m.url} target="_blank" rel="noreferrer">
                    <strong>{m.name}</strong>
                    <div className="mini-card-meta">
                      <span>{m.platform}</span>
                      <span>{m.category.replaceAll('_', ' ')}</span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          )}

          <div className="mini-card-meta">Data as of {c.as_of_date}</div>
        </div>
      </aside>
    );
  }

  if (selected.layer === 'institution') {
    const inst = data.institutions.find((x) => x.openalex_id === selected.id);
    if (!inst) return null;
    const linkedPapers = data.papers.filter((p) => p.institution_ids.includes(inst.openalex_id));

    return (
      <aside className="drawer" aria-label="Institution details">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow" style={{ color: meta.color }}>
              <span className="dot" style={{ background: meta.color }} />
              {t(meta.labelKey, meta.fallbackLabel)} · {inst.openalex_id}
            </div>
            <h2 className="drawer-title">{inst.name}</h2>
            <p className="drawer-sub">
              {inst.city}, {inst.country_code} · {inst.type}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="stat-grid">
            <div className="stat-box">
              <div className="stat-label">Humanoid Works (2020–26)</div>
              <div className="stat-value" style={{ color: '#34d399' }}>
                {formatNumber(inst.humanoid_works_2020_2026)}
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Locomotion Works</div>
              <div className="stat-value">{formatNumber(inst.locomotion_works_2020_2026)}</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Total Citations</div>
              <div className="stat-value">{formatNumber(inst.total_cited_by_count)}</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Coordinates</div>
              <div className="stat-value" style={{ fontSize: '0.78rem' }}>
                {inst.lat.toFixed(3)}, {inst.lng.toFixed(3)}
              </div>
            </div>
          </div>

          {inst.notable_labs.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Notable Labs</h3>
              <div className="tag-row">
                {inst.notable_labs.map((l) => (
                  <span key={l} className="badge emerald">
                    {l}
                  </span>
                ))}
              </div>
            </section>
          )}

          {inst.notable_researchers.length > 0 && (
            <section>
              <h3 className="drawer-section-title">Key Researchers</h3>
              <div className="tag-row">
                {inst.notable_researchers.map((r) => (
                  <span key={r} className="badge">
                    {r}
                  </span>
                ))}
              </div>
            </section>
          )}

          <div className="tag-row">
            <button type="button" className="btn-primary" onClick={() => focusCountry(inst.country_code)}>
              <MapPin size={14} /> Country Dossier ({inst.country_code})
            </button>
            {inst.ror && (
              <a className="badge" href={inst.ror} target="_blank" rel="noreferrer">
                ROR <ExternalLink size={11} />
              </a>
            )}
            {inst.homepage_url && (
              <a className="badge" href={inst.homepage_url} target="_blank" rel="noreferrer">
                Website <ExternalLink size={11} />
              </a>
            )}
          </div>

          <section>
            <h3 className="drawer-section-title">Linked Papers ({linkedPapers.length})</h3>
            {linkedPapers.length === 0 ? (
              <p className="drawer-sub">No top-50 paper sample directly linked yet.</p>
            ) : (
              <div className="mini-list">
                {linkedPapers.slice(0, 12).map((p) => (
                  <a key={p.id} className="mini-card clickable" href={p.url} target="_blank" rel="noreferrer">
                    <strong>{p.title}</strong>
                    <div className="mini-card-meta">
                      <span>{p.year}</span>
                      <span>{p.source}</span>
                      {p.citations !== null && <span className="mono">{formatNumber(p.citations)} cit.</span>}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>
      </aside>
    );
  }

  if (selected.layer === 'robot_oem') {
    const r = data.robots.find((x) => x.id === selected.id);
    if (!r) return null;
    return (
      <aside className="drawer" aria-label="Robot details">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow" style={{ color: meta.color }}>
              <span className="dot" style={{ background: meta.color }} />
              {r.form_factor.replaceAll('_', ' ')}
            </div>
            <h2 className="drawer-title">{r.name}</h2>
            <p className="drawer-sub">
              {r.company} · {r.city}, {r.country_code}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="drawer-body">
          <div className="tag-row">
            <span className="badge violet">{r.commercialization_stage}</span>
            {r.estimated_price_usd && <span className="badge amber">Est. {r.estimated_price_usd}</span>}
          </div>
          <div className="stat-grid">
            <div className="stat-box">
              <div className="stat-label">DOF</div>
              <div className="stat-value">{r.dof ?? '—'}</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Height</div>
              <div className="stat-value">{r.height_cm ? `${r.height_cm} cm` : '—'}</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Weight</div>
              <div className="stat-value">{r.weight_kg ? `${r.weight_kg} kg` : '—'}</div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Payload</div>
              <div className="stat-value">{r.payload_kg ? `${r.payload_kg} kg` : '—'}</div>
            </div>
          </div>
          {r.notes && <div className="callout">{r.notes}</div>}
          <div className="tag-row">
            <a className="btn-primary" href={r.official_url} target="_blank" rel="noreferrer">
              Official Website <ExternalLink size={13} />
            </a>
            {r.video_url && r.video_url !== r.official_url && (
              <a className="badge" href={r.video_url} target="_blank" rel="noreferrer">
                Video / Repo <ExternalLink size={11} />
              </a>
            )}
            <button type="button" className="badge" style={{ cursor: 'pointer' }} onClick={() => focusCountry(r.country_code)}>
              Country Dossier ({r.country_code})
            </button>
          </div>
        </div>
      </aside>
    );
  }

  if (selected.layer === 'opensource') {
    const o = data.opensource.find((x) => x.id === selected.id);
    if (!o) return null;
    return (
      <aside className="drawer" aria-label="Open source details">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow" style={{ color: meta.color }}>
              <span className="dot" style={{ background: meta.color }} />
              {o.category.replaceAll('_', ' ')}
            </div>
            <h2 className="drawer-title">{o.name}</h2>
            <p className="drawer-sub">
              {o.org} · {o.city}, {o.country_code}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="drawer-body">
          <div className="tag-row">
            <span className="badge amber">{o.license}</span>
            <span className="badge">{o.language}</span>
          </div>
          <div className="callout">{o.summary}</div>
          <section>
            <h3 className="drawer-section-title">Supported Platforms</h3>
            <div className="tag-row">
              {o.platforms.map((p) => (
                <span key={p} className="badge">
                  {p}
                </span>
              ))}
            </div>
          </section>
          <div className="tag-row">
            <a className="btn-primary" href={o.repo_url} target="_blank" rel="noreferrer">
              Open GitHub <ExternalLink size={13} />
            </a>
            <button type="button" className="badge" style={{ cursor: 'pointer' }} onClick={() => focusCountry(o.country_code)}>
              Country Dossier ({o.country_code})
            </button>
          </div>
        </div>
      </aside>
    );
  }

  if (selected.layer === 'investment') {
    const inv = data.investments.find((x) => x.id === selected.id);
    if (!inv) return null;
    return (
      <aside className="drawer" aria-label="Investment details">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow" style={{ color: meta.color }}>
              <span className="dot" style={{ background: meta.color }} />
              {inv.round_type}
            </div>
            <h2 className="drawer-title">{inv.entity}</h2>
            <p className="drawer-sub">
              {inv.city}, {inv.country_code} · {inv.date}
            </p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>
        <div className="drawer-body">
          <div className="stat-grid">
            <div className="stat-box">
              <div className="stat-label">Amount</div>
              <div className="stat-value" style={{ color: '#fb7185' }}>
                {formatUSD(inv.amount_usd_m)}
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Valuation</div>
              <div className="stat-value">{formatUSD(inv.valuation_usd_m)}</div>
            </div>
          </div>
          <section>
            <h3 className="drawer-section-title">Lead Investors / Backers</h3>
            <div className="tag-row">
              {inv.lead_investors.map((i) => (
                <span key={i} className="badge rose">
                  {i}
                </span>
              ))}
            </div>
          </section>
          <div className="tag-row">
            <a className="btn-primary" href={inv.source_url} target="_blank" rel="noreferrer">
              Source <ExternalLink size={13} />
            </a>
            <button type="button" className="badge" style={{ cursor: 'pointer' }} onClick={() => focusCountry(inv.country_code)}>
              Country Dossier ({inv.country_code})
            </button>
          </div>
        </div>
      </aside>
    );
  }

  const pol = data.policies.find((x) => x.id === selected.id);
  if (!pol) return null;
  return (
    <aside className="drawer" aria-label="Policy details">
      <div className="drawer-header">
        <div>
          <div className="drawer-eyebrow" style={{ color: meta.color }}>
            <span className="dot" style={{ background: meta.color }} />
            {pol.policy_type.replaceAll('_', ' ')}
          </div>
          <h2 className="drawer-title">{pol.title}</h2>
          <p className="drawer-sub">
            {pol.country_code} · {pol.year} · {pol.status}
          </p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
          <X size={16} />
        </button>
      </div>
      <div className="drawer-body">
        <div className="callout">{pol.summary}</div>
        <div className="tag-row">
          <a className="btn-primary" href={pol.source_url} target="_blank" rel="noreferrer">
            Official Source <ExternalLink size={13} />
          </a>
          <button type="button" className="badge" style={{ cursor: 'pointer' }} onClick={() => focusCountry(pol.country_code)}>
            Country Dossier ({pol.country_code})
          </button>
        </div>
      </div>
    </aside>
  );
}
