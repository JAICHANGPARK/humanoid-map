import { useEffect, useState } from 'react';
import { useHumanoidData } from './hooks/useHumanoidData';
import { useI18n } from './hooks/useI18n';
import type { PaperRecord, SelectedEntity, ViewTab } from './types/data';
import { TopNav } from './components/TopNav';
import { WorldMapView } from './components/WorldMapView';
import { CivWorldMapView } from './components/CivWorldMapView';
import { RobotsMarketView } from './components/RobotsMarketView';
import { ResearchPapersView } from './components/ResearchPapersView';
import { OpenSourceView } from './components/OpenSourceView';
import { InvestmentsPoliciesView } from './components/InvestmentsPoliciesView';
import { NewsView } from './components/NewsView';
import { HistoryTimelineView } from './components/HistoryTimelineView';
import { MediaGlossaryView } from './components/MediaGlossaryView';
import { ResearchDocsView } from './components/ResearchDocsView';
import { RoadmapView } from './components/RoadmapView';

export function App() {
  const { data, loading, error } = useHumanoidData();
  const {
    locale,
    setLocale,
    isRtl,
    t,
    countryName,
    formFactorLabel,
    stageLabel,
    formatNumber,
    formatUSD,
  } = useI18n(data?.localesFile, data?.glossary30, data?.uiMessages30);

  const [activeTab, setActiveTab] = useState<ViewTab>(() => {
    try {
      const tab = new URLSearchParams(window.location.search).get('tab');
      if (
        tab === 'map' ||
        tab === 'robots' ||
        tab === 'research' ||
        tab === 'opensource' ||
        tab === 'capital' ||
        tab === 'news' ||
        tab === 'history' ||
        tab === 'roadmap' ||
        tab === 'media' ||
        tab === 'docs'
      ) {
        return tab;
      }
    } catch {
      // ignore
    }
    return 'map';
  });
  const [docsMode, setDocsMode] = useState<'reports' | 'okf'>(() => {
    try {
      return new URLSearchParams(window.location.search).get('docsMode') === 'okf'
        ? 'okf'
        : 'reports';
    } catch {
      return 'reports';
    }
  });
  const [mapMode, setMapMode] = useState<'atlas' | 'civ'>(() => {
    try {
      const p = new URLSearchParams(window.location.search).get('view');
      return p === 'civ' ? 'civ' : 'atlas';
    } catch {
      return 'atlas';
    }
  });
  const [activeDoc, setActiveDoc] = useState<string | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<SelectedEntity | null>(null);
  const [focusedPaper, setFocusedPaper] = useState<PaperRecord | null>(null);
  const [focusedRepoId, setFocusedRepoId] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (loading) {
    return (
      <div className="center-state" style={{ height: '100dvh' }}>
        <div className="spinner" />
        <span>Loading atlas data...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="center-state" style={{ height: '100dvh', padding: 24, textAlign: 'center' }}>
        <h1 style={{ margin: 0 }}>Could not load data</h1>
        <p style={{ maxWidth: 520 }}>{error || 'Unknown error'}</p>
      </div>
    );
  }

  const jumpToMap = (entity: SelectedEntity) => {
    setSelectedEntity(entity);
    setActiveTab('map');
  };

  const openDoc = (filename: string) => {
    setActiveDoc(filename);
    setDocsMode('reports');
    setActiveTab('docs');
  };

  const openOkf = () => {
    setDocsMode('okf');
    setActiveTab('docs');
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
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        t={t}
      />

      <main className="main-area">
        {activeTab === 'map' && mapMode === 'atlas' && (
          <WorldMapView
            data={data}
            theme={theme}
            locale={locale}
            selected={selectedEntity}
            onSelect={setSelectedEntity}
            focusedPaper={focusedPaper}
            onClearFocusedPaper={() => setFocusedPaper(null)}
            onOpenDoc={openDoc}
            mapMode={mapMode}
            onMapModeChange={setMapMode}
            t={t}
            countryName={countryName}
            formFactorLabel={formFactorLabel}
            stageLabel={stageLabel}
            formatNumber={formatNumber}
            formatUSD={formatUSD}
          />
        )}

        {activeTab === 'map' && mapMode === 'civ' && (
          <CivWorldMapView
            data={data}
            selected={selectedEntity}
            onSelect={setSelectedEntity}
            onOpenDoc={openDoc}
            onSwitchToAtlas={() => setMapMode('atlas')}
            t={t}
            countryName={countryName}
            formFactorLabel={formFactorLabel}
            stageLabel={stageLabel}
            formatNumber={formatNumber}
            formatUSD={formatUSD}
          />
        )}

        {activeTab === 'robots' && (
          <RobotsMarketView
            companies={data.companies}
            robots={data.robots}
            supplyChain={data.supplyChain}
            deployments={data.deployments}
            locale={locale}
            formatUSD={formatUSD}
            onLocateCompany={(c) => {
              const firstRobot = c.robot_ids.length > 0 ? data.robots.find((r) => r.id === c.robot_ids[0]) : undefined;
              if (firstRobot) {
                jumpToMap({
                  layer: 'robot_oem',
                  id: firstRobot.id,
                  lat: firstRobot.lat,
                  lng: firstRobot.lng,
                  country_code: firstRobot.country_code,
                });
              } else {
                const country = data.countries.find((x) => x.country_code === c.country_code);
                jumpToMap({
                  layer: 'country',
                  id: c.country_code,
                  lat: country?.lat ?? c.lat,
                  lng: country?.lng ?? c.lng,
                  country_code: c.country_code,
                });
              }
            }}
            onLocate={(r) =>
              jumpToMap({
                layer: 'robot_oem',
                id: r.id,
                lat: r.lat,
                lng: r.lng,
                country_code: r.country_code,
              })
            }
            onLocateSupplyChain={(s) =>
              jumpToMap({
                layer: 'supply_chain',
                id: s.id,
                lat: s.lat,
                lng: s.lng,
                country_code: s.country_code,
              })
            }
            t={t}
            countryName={countryName}
            formFactorLabel={formFactorLabel}
            stageLabel={stageLabel}
          />
        )}

        {activeTab === 'research' && (
          <ResearchPapersView
            countries={data.countries}
            institutions={data.institutions}
            papers={data.papers}
            trends={data.trends}
            repos={data.opensource}
            graphNodeIds={data.ossGraph.nodes.map((n) => n.id)}
            onOpenRepoInGraph={(repoId) => {
              setFocusedRepoId(repoId);
              setActiveTab('opensource');
            }}
            onLocateInstitution={(inst) => {
              setFocusedPaper(null);
              jumpToMap({
                layer: 'institution',
                id: inst.openalex_id,
                lat: inst.lat,
                lng: inst.lng,
                country_code: inst.country_code,
              });
            }}
            onLocatePaper={(paper) => {
              setSelectedEntity(null);
              setFocusedPaper(paper);
              setMapMode('atlas');
              setActiveTab('map');
            }}
            countryName={countryName}
            formatNumber={formatNumber}
            t={t}
          />
        )}

        {activeTab === 'opensource' && (
          <OpenSourceView
            repos={data.opensource}
            ossGraph={data.ossGraph}
            papers={data.papers}
            initialFocusRepoId={focusedRepoId}
            onClearFocusRepo={() => setFocusedRepoId(null)}
            onLocate={(o) =>
              jumpToMap({
                layer: 'opensource',
                id: o.id,
                lat: o.lat,
                lng: o.lng,
                country_code: o.country_code,
              })
            }
            countryName={countryName}
            t={t}
          />
        )}

        {activeTab === 'capital' && (
          <InvestmentsPoliciesView
            countries={data.countries}
            investments={data.investments}
            policies={data.policies}
            stocks={data.stocks}
            onLocatePolicy={(p) =>
              jumpToMap({
                layer: 'policy',
                id: p.id,
                lat: p.lat,
                lng: p.lng,
                country_code: p.country_code,
              })
            }
            onLocateStock={(s) =>
              jumpToMap({
                layer: 'country',
                id: s.country_code,
                lat: s.lat,
                lng: s.lng,
                country_code: s.country_code,
              })
            }
            countryName={countryName}
            formatNumber={formatNumber}
            formatUSD={formatUSD}
            t={t}
          />
        )}

        {activeTab === 'news' && (
          <NewsView
            news={data.news}
            countryName={countryName}
            formatNumber={formatNumber}
            t={t}
          />
        )}

        {activeTab === 'history' && (
          <HistoryTimelineView
            timeline={data.timeline}
            locale={locale}
            onLocateEvent={(ev) => {
              const country = data.countries.find((x) => x.country_code === ev.country_code);
              jumpToMap({
                layer: 'country',
                id: ev.country_code,
                lat: ev.lat || country?.lat || 0,
                lng: ev.lng || country?.lng || 0,
                country_code: ev.country_code,
              });
            }}
            countryName={countryName}
            formatNumber={formatNumber}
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
            countryName={countryName}
            t={t}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            data={data}
            onNavigateTab={setActiveTab}
            onOpenDoc={openDoc}
            onOpenOkf={openOkf}
            onLocateRepo={(repo) =>
              jumpToMap({
                layer: 'opensource',
                id: repo.id,
                lat: repo.lat,
                lng: repo.lng,
                country_code: repo.country_code,
              })
            }
            onLocateRobot={(robot) =>
              jumpToMap({
                layer: 'robot_oem',
                id: robot.id,
                lat: robot.lat,
                lng: robot.lng,
                country_code: robot.country_code,
              })
            }
            formatNumber={formatNumber}
            t={t}
          />
        )}

        {activeTab === 'docs' && (
          <ResearchDocsView
            manifest={data.docsManifest}
            initialDoc={activeDoc}
            initialMode={docsMode}
            locale={locale}
            locales={data.localesFile.locales}
            t={t}
          />
        )}
      </main>
    </div>
  );
}

export default App;
