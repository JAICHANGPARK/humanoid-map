import {
  BookOpen,
  Bot,
  Code2,
  FileText,
  Globe2,
  GraduationCap,
  Languages,
  Moon,
  Sun,
  TrendingUp,
  Video,
  Github,
} from 'lucide-react';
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
  const tabs: { id: ViewTab; label: string; icon: React.ReactNode }[] = [
    { id: 'map', label: 'Map', icon: <Globe2 size={14} /> },
    { id: 'robots', label: t('layer_robots', 'Robots'), icon: <Bot size={14} /> },
    { id: 'research', label: t('layer_research', 'Research'), icon: <GraduationCap size={14} /> },
    { id: 'opensource', label: t('layer_opensource', 'Open Source'), icon: <Code2 size={14} /> },
    { id: 'capital', label: t('layer_investments', 'Investments'), icon: <TrendingUp size={14} /> },
    { id: 'media', label: t('glossary_title', 'Glossary'), icon: <Video size={14} /> },
    { id: 'docs', label: 'Docs', icon: <FileText size={14} /> },
  ];

  return (
    <header className="topnav">
      <div className="brand" onClick={() => onTabChange('map')} role="button" tabIndex={0}>
        <div className="brand-mark">
          <Bot size={18} />
        </div>
        <div className="brand-text">
          <span className="brand-title">{t('app_title', 'Global Humanoid Map')}</span>
          <span className="brand-sub">Embodied AI Observatory · 30 Locales</span>
        </div>
      </div>

      <nav className="nav-tabs" aria-label="Primary">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="nav-controls">
        <div className="lang-select-wrap" title="Select language (30 locales)">
          <Languages size={14} color="var(--accent)" />
          <select
            className="lang-select"
            value={locale}
            onChange={(e) => onLocaleChange(e.target.value)}
            aria-label="Language selector"
          >
            {locales.map((l) => (
              <option key={l.code} value={l.code}>
                {l.name_native} ({l.code}){l.dir === 'rtl' ? ' · RTL' : ''}
              </option>
            ))}
          </select>
          {isRtl && <span className="rtl-badge">RTL</span>}
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <a
          className="icon-btn"
          href="https://github.com/JAICHANGPARK/humanoid-map"
          target="_blank"
          rel="noreferrer"
          title="Open GitHub repository"
          aria-label="GitHub repository"
        >
          <Github size={15} />
        </a>
      </div>
    </header>
  );
}
