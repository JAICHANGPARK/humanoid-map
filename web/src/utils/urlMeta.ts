export function extractDomain(url?: string | null): string {
  if (!url) return '';
  try {
    const u = new URL(url);
    return u.hostname.replace(/^www\./i, '').toLowerCase();
  } catch {
    const m = url.match(/https?:\/\/(?:www\.)?([^/:?#]+)/i);
    return m ? m[1].toLowerCase() : '';
  }
}

export function formatSourceLabel(url?: string | null, sourceName?: string | null): string {
  const dom = extractDomain(url);
  if (sourceName && dom && !sourceName.toLowerCase().includes(dom)) {
    return `${sourceName} · ${dom}`;
  }
  return sourceName || dom || 'Source';
}
