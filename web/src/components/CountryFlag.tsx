import { useEffect, useState } from 'react';

interface CountryFlagProps {
  code?: string | null;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

function toFlagEmoji(cc: string): string {
  return String.fromCodePoint(
    0x1f1e6 + cc.charCodeAt(0) - 65,
    0x1f1e6 + cc.charCodeAt(1) - 65
  );
}

export function CountryFlag({ code, size = 'md', label }: CountryFlagProps) {
  const cc = (code || '').trim().toUpperCase();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [cc]);

  if (!/^[A-Z]{2}$/.test(cc)) return null;

  if (failed) {
    return (
      <span
        className={`country-flag-emoji country-flag-emoji-${size}`}
        role="img"
        aria-label={label || cc}
      >
        {toFlagEmoji(cc)}
      </span>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/${cc.toLowerCase()}.svg`}
      alt={label || cc}
      className={`country-flag country-flag-${size}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
