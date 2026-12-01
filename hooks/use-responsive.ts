// Dimensions API: read the window size and re-render when it changes
// (rotation, resizing a browser window, split-screen on tablets).
import { useEffect, useState } from 'react';
import { Dimensions, type ScaledSize } from 'react-native';

export type Breakpoint = 'phone' | 'tablet' | 'desktop';

export function useResponsive() {
  const [window, setWindow] = useState<ScaledSize>(() => Dimensions.get('window'));

  useEffect(() => {
    const sub = Dimensions.addEventListener('change', ({ window }) => setWindow(window));
    return () => sub.remove();
  }, []);

  const { width, height } = window;
  const breakpoint: Breakpoint = width >= 1024 ? 'desktop' : width >= 600 ? 'tablet' : 'phone';

  return {
    width,
    height,
    breakpoint,
    isLandscape: width > height,
    /** Number of grid columns that fit comfortably at this width. */
    columns: breakpoint === 'desktop' ? 3 : breakpoint === 'tablet' ? 2 : 1,
    /** Scale a size relative to a 375px-wide reference phone, capped so it doesn't explode on tablets. */
    scale: (size: number) => Math.round(size * Math.min(width / 375, 1.3)),
  };
}
