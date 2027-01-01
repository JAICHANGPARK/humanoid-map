import { useEffect, useState } from 'react';
import { useHumanoidData } from './hooks/useHumanoidData';
import { useI18n } from './hooks/useI18n';
import { useViewportPosture } from './hooks/useViewportPosture';
import type { PaperRecord, SelectedEntity, ViewTab } from './types/data';
import { TopNav } from './components/TopNav';
import { LiveGlobeView, type MapMode } from './components/LiveGlobeView';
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
import { OntologyView } from './components/OntologyView';

export function App() {
  useViewportPosture();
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
        tab === 'ontology' ||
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
  const [mapMode, setMapMode] = useState<MapMode>(() => {
    try {
      const p = new URLSearchParams(window.location.search).get('view');
      if (p === 'civ' || p === 'atlas' || p === 'globe') return p;
    } catch {
      // ignore
    }
    return 'atlas';
  });
  const [activeDoc, setActiveDoc] = useState<string | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<SelectedEntity | null>(null);
  const [focusedPaper, setFocusedPaper] = useState<PaperRecord | null>(null);
  const [focusedRepoId, setFocusedRepoId] = useState<string | null>(null);
  const [timelineLaunch, setTimelineLaunch] = useState<{
    year: number;
    autoPlay: boolean;
    nonce: number;
  } | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem('humanoid-map-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('humanoid-map-theme', theme);
    } catch {
      // ignore
    }
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#11151c' : '#f6f7f9');
    }
  }, [theme]);

  if (loading) {
    return (
      <div className="center-state" role="status" aria-live="polite" style={{ height: '100dvh' }}>
        <div className="spinner" aria-hidden="true" />
        <span>Loading atlas data...</span>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div
        className="center-state"
        role="alert"
        style={{ height: '100dvh', padding: 24, textAlign: 'center' }}
      >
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

  const activeTabLabel: Record<ViewTab, string> = {
    map: t('nav_atlas', 'Atlas'),
    robots: t('nav_robots', 'Robots'),
    research: t('nav_research', 'Research'),
    opensource: t('nav_opensource', 'Open source'),
    capital: t('nav_capital', 'Capital'),
    news: t('nav_news', 'News'),
    history: t('nav_history', 'History'),
    roadmap: t('nav_roadmap', 'Roadmap'),
    ontology: t('nav_ontology', 'Ontology'),
    media: t('nav_glossary', 'Glossary'),
    docs: t('nav_docs', 'Docs'),
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t('skip_to_content', 'Skip to main content')}
      </a>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {activeTabLabel[activeTab]}
      </div>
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

      <main className="main-area" id="main-content" tabIndex={-1}>
        {activeTab === 'map' && mapMode === 'globe' && (
          <LiveGlobeView
            data={data}
            locale={locale}
            selected={selectedEntity}
            onSelect={setSelectedEntity}
            onOpenDoc={openDoc}
            onMapModeChange={setMapMode}
            t={t}
            countryName={countryName}
            formFactorLabel={formFactorLabel}
            stageLabel={stageLabel}
            formatNumber={formatNumber}
            formatUSD={formatUSD}
          />
        )}

        {activeTab === 'map' && mapMode === 'atlas' && (
          <WorldMapView
            data={data}
            theme={theme}
            locale={locale}
            selected={selectedEntity}
            onSelect={setSelectedEntity}
            focusedPaper={focusedPaper}
            onClearFocusedPaper={() => setFocusedPaper(null)}
            timelineLaunch={timelineLaunch}
            onClearTimelineLaunch={() => setTimelineLaunch(null)}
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
            locale={locale}
            selected={selectedEntity}
            onSelect={setSelectedEntity}
            onOpenDoc={openDoc}
            onMapModeChange={setMapMode}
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
            onLocateCompany={(c) =>
              jumpToMap({
                layer: 'company',
                id: c.id,
                lat: c.lat,
                lng: c.lng,
                country_code: c.country_code,
              })
            }
            onLocate={(r) =>
              jumpToMap({
                layer: 'robot_oem',
                id: r.id,
                lat: r.lat,
                lng: r.lng,
                country_code: r.country_code,
              })
            }
            onLocateDeployment={(d) =>
              jumpToMap({
                layer: 'deployment',
                id: d.id,
                lat: d.lat,
                lng: d.lng,
                country_code: d.country_code,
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
            locale={locale}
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
            softwareStack={data.softwareStack}
            papers={data.papers}
            locale={locale}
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
            locale={locale}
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
                layer: 'stock',
                id: s.id,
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
            locale={locale}
            countryName={countryName}
            formatNumber={formatNumber}
            t={t}
          />
        )}

        {activeTab === 'history' && (
          <HistoryTimelineView
            timeline={data.timeline}
            locale={locale}
            onPlayOnMap={(year) => {
              setSelectedEntity(null);
              setFocusedPaper(null);
              setMapMode('atlas');
              setTimelineLaunch({ year, autoPlay: true, nonce: Date.now() });
              setActiveTab('map');
            }}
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

        {activeTab === 'ontology' && (
          <OntologyView
            ontology={data.ontology}
            locale={locale}
            countryName={countryName}
            formatNumber={formatNumber}
            t={t}
            onOpenDoc={openDoc}
            onLocateNode={(node) => {
              if (
                node.map_layer &&
                node.raw_id &&
                typeof node.lat === 'number' &&
                typeof node.lng === 'number'
              ) {
                jumpToMap({
                  layer: node.map_layer,
                  id: node.raw_id,
                  lat: node.lat,
                  lng: node.lng,
                  country_code: node.country_code || '',
                });
              }
            }}
          />
        )}

        {activeTab === 'docs' && (
          <ResearchDocsView
            manifest={data.docsManifest}
            initialDoc={activeDoc}
            initialMode={docsMode}
            locale={locale}
            locales={data.localesFile.locales}
            theme={theme}
            t={t}
          />
        )}
      </main>
    </div>
  );
}

export default App;
