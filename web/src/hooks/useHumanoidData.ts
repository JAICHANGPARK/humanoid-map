import { useEffect, useState } from 'react';
import type { HumanoidDatasetBundle } from '../types/data';

const BASE = import.meta.env.BASE_URL;

async function fetchJson<T>(relativePath: string): Promise<T> {
  const url = `${BASE}${relativePath}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export function useHumanoidData() {
  const [data, setData] = useState<HumanoidDatasetBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadAll() {
      try {
        const [
          countries,
          companies,
          robots,
          supplyChain,
          institutions,
          papers,
          trends,
          timeline,
          opensource,
          ossGraph,
          softwareStack,
          investments,
          policies,
          deployments,
          stocks,
          media,
          news,
          glossary,
          ontology,
          allLayersGeo,
          localesFile,
          glossary30,
          uiMessages30,
          docsManifest,
        ] = await Promise.all([
          fetchJson<HumanoidDatasetBundle['countries']>('content/data/countries.json'),
          fetchJson<HumanoidDatasetBundle['companies']>('content/data/companies.json'),
          fetchJson<HumanoidDatasetBundle['robots']>('content/data/robots.json'),
          fetchJson<HumanoidDatasetBundle['supplyChain']>('content/data/supply_chain.json'),
          fetchJson<HumanoidDatasetBundle['institutions']>('content/data/institutions.json'),
          fetchJson<HumanoidDatasetBundle['papers']>('content/data/papers.json'),
          fetchJson<HumanoidDatasetBundle['trends']>('content/data/trends.json'),
          fetchJson<HumanoidDatasetBundle['timeline']>('content/data/timeline.json'),
          fetchJson<HumanoidDatasetBundle['opensource']>('content/data/opensource.json'),
          fetchJson<HumanoidDatasetBundle['ossGraph']>('content/data/oss_graph.json'),
          fetchJson<HumanoidDatasetBundle['softwareStack']>('content/data/software_stack.json'),
          fetchJson<HumanoidDatasetBundle['investments']>('content/data/investments.json'),
          fetchJson<HumanoidDatasetBundle['policies']>('content/data/policies.json'),
          fetchJson<HumanoidDatasetBundle['deployments']>('content/data/deployments.json'),
          fetchJson<HumanoidDatasetBundle['stocks']>('content/data/stocks.json'),
          fetchJson<HumanoidDatasetBundle['media']>('content/data/media_channels.json'),
          fetchJson<HumanoidDatasetBundle['news']>('content/data/news.json'),
          fetchJson<HumanoidDatasetBundle['glossary']>('content/data/glossary.json'),
          fetchJson<HumanoidDatasetBundle['ontology']>('content/data/ontology.json'),
          fetchJson<HumanoidDatasetBundle['allLayersGeo']>('content/geo/global_all_layers.geojson'),
          fetchJson<HumanoidDatasetBundle['localesFile']>('content/i18n/locales.json'),
          fetchJson<HumanoidDatasetBundle['glossary30']>('content/i18n/glossary-30lang.json'),
          fetchJson<HumanoidDatasetBundle['uiMessages30']>('content/i18n/ui-messages-30lang.json'),
          fetchJson<HumanoidDatasetBundle['docsManifest']>('content/docs/manifest.json'),
        ]);
        if (!active) return;
        setData({
          countries,
          companies,
          robots,
          supplyChain,
          institutions,
          papers,
          trends,
          timeline,
          opensource,
          ossGraph,
          softwareStack,
          investments,
          policies,
          deployments,
          stocks,
          media,
          news,
          glossary,
          ontology,
          allLayersGeo,
          localesFile,
          glossary30,
          uiMessages30,
          docsManifest,
        });
        setLoading(false);
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    }
    loadAll();
    return () => {
      active = false;
    };
  }, []);

  return { data, loading, error };
}
