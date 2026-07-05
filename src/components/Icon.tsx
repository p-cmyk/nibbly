// Minimal stroke icons for functional controls (chat, voice, camera).
// Stickers stay for content; these are for buttons where emoji looks off.

import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type IconName =
  | 'camera' | 'mic' | 'voice' | 'send' | 'keyboard' | 'phoneDown'
  | 'barcode' | 'check' | 'close' | 'flip' | 'chevronRight' | 'clock';

const PATHS: Record<IconName, React.ReactNode> = {
  camera: (
    <>
      <Path d="M4 8.5h2.8l1.7-2.5h7l1.7 2.5H20a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5a1 1 0 0 1 1-1z" />
      <Circle cx={12} cy={14} r={3.4} />
    </>
  ),
  mic: (
    <>
      <Rect x={9} y={3} width={6} height={11} rx={3} />
      <Path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
    </>
  ),
  voice: <Path d="M4 10v4M8 7.5v9M12 4.5v15M16 7.5v9M20 10v4" />,
  send: <Path d="M12 19V5.5M6.5 11 12 5.5 17.5 11" />,
  keyboard: (
    <>
      <Rect x={3} y={6.5} width={18} height={11} rx={2} />
      <Path d="M7 10.5h.01M11 10.5h.01M15 10.5h.01M17.5 10.5h.01M7 13.8h.01M17 13.8h.01M9.5 13.8h5" />
    </>
  ),
  phoneDown: <Path d="M3.5 13.5c5-4.6 12-4.6 17 0M3.5 13.5l2.3 2.8 3.2-1.9v-2.6M20.5 13.5l-2.3 2.8-3.2-1.9v-2.6" />,
  barcode: <Path d="M4 6v12M7.5 6v12M10 6v9M12.5 6v12M15 6v9M17.5 6v12M20 6v12" />,
  check: <Path d="M5 13l4.5 4.5L19 7" />,
  close: <Path d="M6 6l12 12M18 6 6 18" />,
  flip: <Path d="M4 9a8 8 0 0 1 14-2.5M20 4v3.5h-3.5M20 15a8 8 0 0 1-14 2.5M4 20v-3.5h3.5" />,
  chevronRight: <Path d="M9 5l7 7-7 7" />,
  clock: (
    <>
      <Circle cx={12} cy={12} r={8.5} />
      <Path d="M12 7.5V12l3 2" />
    </>
  ),
};

export function Icon({ name, size = 22, color = '#FFFFFF', strokeWidth = 2 }: { name: IconName; size?: number; color?: string; strokeWidth?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      {PATHS[name]}
    </Svg>
  );
}
