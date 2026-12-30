import { useEffect, useState } from 'react';
import { useHumanoidData } from './hooks/useHumanoidData';
import { useI18n } from './hooks/useI18n';
import type { SelectedEntity, ViewTab } from './types/data';
import { TopNav } from './components/TopNav';
import { WorldMapView } from './components/WorldMapView';
import { RobotsMarketView } from './components/RobotsMarketView';
import { ResearchPapersView } from './components/ResearchPapersView';
import { OpenSourceView } from './components/OpenSourceView';
import { InvestmentsPoliciesView } from './components/InvestmentsPoliciesView';
import { MediaGlossaryView } from './components/MediaGlossaryView';
import { ResearchDocsView } from './components/ResearchDocsView';

export function App() {
  const { data, loading, error } = useHumanoidData();
  const { locale, setLocale, isRtl, t, formatNumber, formatUSD } = useI18n(
    data?.localesFile,
    data?.glossary30
  );

  const [activeTab, setActiveTab] = useState<ViewTab>('map');
  const [selectedEntity, setSelectedEntity] = useState<SelectedEntity | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (loading) {
    return (
      <div className="center-state" style={{ height: '100vh' }}>
        <div className="spinner" />
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
          Loading Global Humanoid Map...
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Fetching 28 countries, 100 universities, 190 papers &amp; 30 locales
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="center-state" style={{ height: '100vh', padding: 24, textAlign: 'center' }}>
        <h1 style={{ margin: 0, color: '#fb7185' }}>Failed to load datasets</h1>
        <p style={{ maxWidth: 520 }}>{error || 'Unknown error'}</p>
      </div>
    );
  }

  const jumpToMap = (entity: SelectedEntity) => {
    setSelectedEntity(entity);
    setActiveTab('map');
  };

  return (
    <div className="app-shell">
      <TopNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        locales={data.localesFile.locales}
        locale={locale}
        isRtl={isRtl}
        onLocaleChange={setLocale}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        t={t}
      />

      <main className="main-area">
        {activeTab === 'map' && (
          <WorldMapView
            data={data}
            theme={theme}
            selected={selectedEntity}
            onSelect={setSelectedEntity}
            t={t}
            formatNumber={formatNumber}
            formatUSD={formatUSD}
          />
        )}

        {activeTab === 'robots' && (
          <RobotsMarketView
            robots={data.robots}
            onLocate={(r) =>
              jumpToMap({
                layer: 'robot_oem',
                id: r.id,
                lat: r.lat,
                lng: r.lng,
                country_code: r.country_code,
              })
            }
            t={t}
          />
        )}

        {activeTab === 'research' && (
          <ResearchPapersView
            countries={data.countries}
            institutions={data.institutions}
            papers={data.papers}
            onLocateInstitution={(inst) =>
              jumpToMap({
                layer: 'institution',
                id: inst.openalex_id,
                lat: inst.lat,
                lng: inst.lng,
                country_code: inst.country_code,
              })
            }
            formatNumber={formatNumber}
            t={t}
          />
        )}

        {activeTab === 'opensource' && (
          <OpenSourceView
            repos={data.opensource}
            onLocate={(o) =>
              jumpToMap({
                layer: 'opensource',
                id: o.id,
                lat: o.lat,
                lng: o.lng,
                country_code: o.country_code,
              })
            }
            t={t}
          />
        )}

        {activeTab === 'capital' && (
          <InvestmentsPoliciesView
            countries={data.countries}
            investments={data.investments}
            policies={data.policies}
            onLocatePolicy={(p) =>
              jumpToMap({
                layer: 'policy',
                id: p.id,
                lat: p.lat,
                lng: p.lng,
                country_code: p.country_code,
              })
            }
            formatUSD={formatUSD}
            t={t}
          />
        )}

        {activeTab === 'media' && (
          <MediaGlossaryView
            media={data.media}
            glossary={data.glossary}
            glossary30={data.glossary30}
            locales={data.localesFile.locales}
            locale={locale}
            t={t}
          />
        )}

        {activeTab === 'docs' && <ResearchDocsView manifest={data.docsManifest} />}
      </main>
    </div>
  );
}
export default App;
