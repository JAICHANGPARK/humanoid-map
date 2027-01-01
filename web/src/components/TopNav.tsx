import { useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { Github, Languages, Moon, Sun } from 'lucide-react';
import type { LocaleMeta, ViewTab } from '../types/data';

interface TopNavProps {
  activeTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  locales: LocaleMeta[];
  locale: string;
  isRtl: boolean;
  onLocaleChange: (code: string) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  t: (key: string, fallback?: string) => string;
}

export function TopNav({
  activeTab,
  onTabChange,
  locales,
  locale,
  isRtl,
  onLocaleChange,
  theme,
  onToggleTheme,
  t,
}: TopNavProps) {
  const tabs: { id: ViewTab; label: string }[] = [
    { id: 'map', label: t('nav_atlas', 'Atlas') },
    { id: 'robots', label: t('nav_robots', 'Robots') },
    { id: 'research', label: t('nav_research', 'Research') },
    { id: 'opensource', label: t('nav_opensource', 'Open source') },
    { id: 'capital', label: t('nav_capital', 'Capital') },
    { id: 'news', label: t('nav_news', 'News') },
    { id: 'history', label: t('nav_history', 'History') },
    { id: 'roadmap', label: t('nav_roadmap', 'Roadmap') },
    { id: 'ontology', label: t('nav_ontology', 'Ontology') },
    { id: 'media', label: t('nav_glossary', 'Glossary') },
    { id: 'docs', label: t('nav_docs', 'Docs') },
  ];

  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const activeBtn = nav.querySelector<HTMLButtonElement>('.nav-tab.active');
    if (!activeBtn) return;
    const reduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    activeBtn.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [activeTab]);

  const handleNavKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const nav = navRef.current;
    if (!nav) return;
    const buttons = Array.from(nav.querySelectorAll<HTMLButtonElement>('.nav-tab'));
    if (buttons.length === 0) return;
    const idx = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (idx < 0) return;
    const dir = isRtl ? -1 : 1;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + dir + buttons.length) % buttons.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - dir + buttons.length) % buttons.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = buttons.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      buttons[nextIdx].focus();
    }
  };

  return (
    <header className="topnav">
      <button type="button" className="brand-btn" onClick={() => onTabChange('map')}>
        {t('app_title', 'Humanoid Map')}
      </button>

      <nav
        ref={navRef}
        className="nav-tabs"
        aria-label="Primary navigation"
        onKeyDown={handleNavKeyDown}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            aria-current={activeTab === tab.id ? 'page' : undefined}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="nav-controls">
        <div className="lang-control">
          <Languages size={15} aria-hidden="true" />
          <select
            className="lang-select"
            value={locale}
            onChange={(e) => onLocaleChange(e.target.value)}
            aria-label={t('language', 'Language')}
          >
            {locales.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name_native} ({l.code})
              </option>
            ))}
          </select>
          {isRtl && <span className="rtl-mark">RTL</span>}
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-pressed={theme === 'dark'}
          title={theme === 'dark' ? t('light_mode', 'Light mode') : t('dark_mode', 'Dark mode')}
          aria-label={theme === 'dark' ? t('light_mode', 'Light mode') : t('dark_mode', 'Dark mode')}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <a
          className="icon-btn"
          href="https://github.com/JAICHANGPARK/humanoid-map"
          target="_blank"
          rel="noreferrer"
          title={t('view_on_github', 'View on GitHub')}
          aria-label={t('view_on_github', 'View on GitHub')}
        >
          <Github size={16} />
        </a>
      </div>
    </header>
  );
}
