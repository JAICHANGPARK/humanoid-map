import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  Glossary30LangFile,
  LocaleMeta,
  LocalesFile,
  UiMessages30LangFile,
} from '../types/data';

const STORAGE_KEY = 'humanoid_map_locale';

function detectInitialLocale(validCodes: string[]): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('lang');
    if (fromUrl && validCodes.includes(fromUrl)) return fromUrl;

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && validCodes.includes(saved)) return saved;

    const nav = navigator.language || 'en';
    if (validCodes.includes(nav)) return nav;
    const base = nav.split('-')[0];
    if (base === 'zh') {
      return nav.toLowerCase().includes('tw') || nav.toLowerCase().includes('hk')
        ? 'zh-Hant'
        : 'zh-Hans';
    }
    if (validCodes.includes(base)) return base;
  } catch {
    // ignore storage/navigation errors
  }
  return 'en';
}

export function useI18n(
  localesFile: LocalesFile | undefined,
  glossary30: Glossary30LangFile | undefined,
  uiMessages30: UiMessages30LangFile | undefined
) {
  const validCodes = useMemo(
    () => (localesFile ? localesFile.locales.map((l) => l.code) : ['en']),
    [localesFile]
  );

  const [locale, setLocaleState] = useState<string>('en');

  useEffect(() => {
    if (localesFile) {
      setLocaleState(detectInitialLocale(validCodes));
    }
  }, [localesFile, validCodes]);

  const currentMeta: LocaleMeta = useMemo(() => {
    const found = localesFile?.locales.find((l) => l.code === locale);
    return (
      found || {
        code: 'en',
        name_en: 'English',
        name_native: 'English',
        script: 'Latn',
        dir: 'ltr',
        region: 'Global',
        fallback: 'en',
      }
    );
  }, [localesFile, locale]);

  useEffect(() => {
    document.documentElement.lang = currentMeta.code;
    document.documentElement.dir = currentMeta.dir;
  }, [currentMeta]);

  const setLocale = useCallback((next: string) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  }, []);

  const t = useCallback(
    (key: string, fallback?: string): string => {
      const msgBucket = uiMessages30?.messages?.[key];
      const lblBucket = glossary30?.ui_labels?.[key];
      const chain = [locale, currentMeta.fallback, 'en'];
      for (const code of chain) {
        if (code && msgBucket?.[code]?.trim()) return msgBucket[code];
        if (code && lblBucket?.[code]?.trim()) return lblBucket[code];
      }
      return fallback ?? key;
    },
    [uiMessages30, glossary30, locale, currentMeta.fallback]
  );

  const termLabel = useCallback(
    (key: string, fallback?: string): string => {
      const bucket = glossary30?.terms?.[key];
      if (!bucket) return fallback ?? key;
      const chain = [locale, currentMeta.fallback, 'en'];
      for (const code of chain) {
        if (code && bucket[code]?.trim()) return bucket[code];
      }
      return fallback ?? key;
    },
    [glossary30, locale, currentMeta.fallback]
  );

  const displayNames = useMemo(() => {
    try {
      return new Intl.DisplayNames([locale], { type: 'region' });
    } catch {
      return null;
    }
  }, [locale]);

  const countryName = useCallback(
    (countryCode: string, fallbackEn?: string): string => {
      try {
        const localized = displayNames?.of(countryCode.toUpperCase());
        if (localized && localized !== countryCode.toUpperCase()) return localized;
      } catch {
        // ignore invalid region code
      }
      return fallbackEn || countryCode;
    },
    [displayNames]
  );

  const formFactorLabel = useCallback(
    (ff: string): string => {
      switch (ff) {
        case 'bipedal_humanoid':
          return t('ff_bipedal', 'Bipedal humanoid');
        case 'wheeled_humanoid':
          return t('ff_wheeled', 'Wheeled humanoid');
        case 'upper_body_humanoid':
          return t('ff_upper', 'Upper-body humanoid');
        case 'android':
          return t('ff_android', 'Android');
        case 'quadruped_cheetahroid':
          return t('ff_cheetaroid', 'Cheetaroid / quadruped');
        default:
          return ff.replaceAll('_', ' ');
      }
    },
    [t]
  );

  const stageLabel = useCallback(
    (stage: string): string => {
      switch (stage) {
        case 'commercial':
          return t('stage_commercial', 'Commercial');
        case 'pilot':
          return t('stage_pilot', 'Pilot');
        case 'rd':
          return t('stage_rd', 'R&D');
        case 'historical':
          return t('stage_historical', 'Historical');
        default:
          return stage;
      }
    },
    [t]
  );

  const formatNumber = useCallback(
    (n: number) => {
      try {
        return new Intl.NumberFormat(locale).format(n);
      } catch {
        return n.toLocaleString('en-US');
      }
    },
    [locale]
  );

  const formatUSD = useCallback(
    (millions: number | null) => {
      if (millions === null || Number.isNaN(millions)) return t('undisclosed', 'Undisclosed');
      const val = millions * 1_000_000;
      try {
        return new Intl.NumberFormat(locale, {
          style: 'currency',
          currency: 'USD',
          notation: 'compact',
          maximumFractionDigits: val >= 1_000_000_000 ? 2 : 1,
        }).format(val);
      } catch {
        return `$${millions.toFixed(0)}M`;
      }
    },
    [locale, t]
  );

  return {
    locale,
    setLocale,
    currentMeta,
    isRtl: currentMeta.dir === 'rtl',
    t,
    termLabel,
    countryName,
    formFactorLabel,
    stageLabel,
    formatNumber,
    formatUSD,
  };
}
