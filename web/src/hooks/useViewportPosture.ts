import { useEffect, useState } from 'react';

export type WindowSizeClass = 'compact' | 'medium' | 'expanded' | 'large';
export type DevicePostureKind = 'continuous' | 'book' | 'tabletop';

export interface ViewportPosture {
  windowClass: WindowSizeClass;
  posture: DevicePostureKind;
  isCoarsePointer: boolean;
  reducedMotion: boolean;
}

interface DevicePostureLike extends EventTarget {
  type?: string;
}

function getWindowSizeClass(width: number): WindowSizeClass {
  if (width < 600) return 'compact';
  if (width < 840) return 'medium';
  if (width < 1200) return 'expanded';
  return 'large';
}

function safeMatchMedia(query: string): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null;
  }
  try {
    return window.matchMedia(query);
  } catch {
    return null;
  }
}

function readViewportPosture(): ViewportPosture {
  if (typeof window === 'undefined') {
    return {
      windowClass: 'large',
      posture: 'continuous',
      isCoarsePointer: false,
      reducedMotion: false,
    };
  }

  const width = window.visualViewport?.width ?? window.innerWidth;
  const windowClass = getWindowSizeClass(width);

  const bookMq = safeMatchMedia('(horizontal-viewport-segments: 2)');
  const tabletopMq = safeMatchMedia('(vertical-viewport-segments: 2)');
  const posture: DevicePostureKind = bookMq?.matches
    ? 'book'
    : tabletopMq?.matches
      ? 'tabletop'
      : 'continuous';

  const isCoarsePointer = Boolean(safeMatchMedia('(pointer: coarse)')?.matches);
  const reducedMotion = Boolean(safeMatchMedia('(prefers-reduced-motion: reduce)')?.matches);

  return { windowClass, posture, isCoarsePointer, reducedMotion };
}

function syncDataset(state: ViewportPosture): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.windowClass = state.windowClass;
  root.dataset.posture = state.posture;
  root.dataset.pointer = state.isCoarsePointer ? 'coarse' : 'fine';
}

export function useViewportPosture(): ViewportPosture {
  const [state, setState] = useState<ViewportPosture>(() => {
    const initial = readViewportPosture();
    syncDataset(initial);
    return initial;
  });

  useEffect(() => {
    const update = () => {
      const next = readViewportPosture();
      syncDataset(next);
      setState((prev) =>
        prev.windowClass === next.windowClass &&
        prev.posture === next.posture &&
        prev.isCoarsePointer === next.isCoarsePointer &&
        prev.reducedMotion === next.reducedMotion
          ? prev
          : next
      );
    };

    update();

    const mqQueries = [
      safeMatchMedia('(horizontal-viewport-segments: 2)'),
      safeMatchMedia('(vertical-viewport-segments: 2)'),
      safeMatchMedia('(pointer: coarse)'),
      safeMatchMedia('(prefers-reduced-motion: reduce)'),
    ].filter((mq): mq is MediaQueryList => Boolean(mq));

    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    window.visualViewport?.addEventListener('resize', update);

    for (const mq of mqQueries) {
      mq.addEventListener('change', update);
    }

    const devicePosture = (navigator as Navigator & { devicePosture?: DevicePostureLike })
      .devicePosture;
    devicePosture?.addEventListener?.('change', update);

    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
      window.visualViewport?.removeEventListener('resize', update);
      for (const mq of mqQueries) {
        mq.removeEventListener('change', update);
      }
      devicePosture?.removeEventListener?.('change', update);
    };
  }, []);

  return state;
}
