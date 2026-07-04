import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { BRANDS, type BrandId } from '@/brand/brands';
import { THEMES, type ThemeDef, type ThemeId } from '@/theme/themes';

export type StarsMode = 'auto' | 'on' | 'off';

type AppState = {
  themeId: ThemeId;
  setThemeId: (t: ThemeId) => void;
  brandId: BrandId;
  setBrandId: (b: BrandId) => void;
  starsMode: StarsMode;
  setStarsMode: (m: StarsMode) => void;
  premium: boolean;
  setPremium: (p: boolean) => void;
  debugBall: boolean;
  setDebugBall: (v: boolean) => void;
  waterToday: number; // ml
  addWater: (ml: number) => void;
  setWaterToday: (ml: number) => void;
  collected: Set<string>;
  collect: (stickerId: string) => void;
};

const Ctx = createContext<AppState | null>(null);

const INITIAL_STICKERS = ['agua', 'manzana', 'pollo', 'zapatilla', 'nibbly', 'omega3'];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>('peach');
  const [brandId, setBrandIdRaw] = useState<BrandId>('nibbly');
  const [starsMode, setStarsMode] = useState<StarsMode>('auto');
  const [premium, setPremium] = useState(false);
  const [debugBall, setDebugBall] = useState(true);
  const [waterToday, setWaterToday] = useState(1150);
  const [collected, setCollected] = useState<Set<string>>(new Set(INITIAL_STICKERS));

  const setBrandId = useCallback((b: BrandId) => {
    setBrandIdRaw(b);
    setThemeId(BRANDS[b].defaultTheme);
  }, []);

  const addWater = useCallback((ml: number) => {
    setWaterToday((w) => Math.max(0, Math.min(4000, w + ml)));
  }, []);

  const collect = useCallback((id: string) => {
    setCollected((s) => new Set(s).add(id));
  }, []);

  const value = useMemo(
    () => ({
      themeId, setThemeId,
      brandId, setBrandId,
      starsMode, setStarsMode,
      premium, setPremium,
      debugBall, setDebugBall,
      waterToday, addWater, setWaterToday,
      collected, collect,
    }),
    [themeId, brandId, starsMode, premium, debugBall, waterToday, collected, setBrandId, addWater, collect],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used inside AppProvider');
  return v;
}

export function useTheme(): ThemeDef {
  return THEMES[useApp().themeId];
}

export function useBrand() {
  return BRANDS[useApp().brandId];
}

export function useStars(): boolean {
  const { starsMode } = useApp();
  const t = useTheme();
  if (starsMode === 'on') return true;
  if (starsMode === 'off') return false;
  return t.stars;
}
