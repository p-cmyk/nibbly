// Minimal SVG charts tuned for finger-first mobile use.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';

import { T } from '@/components/ui';
import { useTheme } from '@/state/AppContext';

/** Weight-style line chart with real series + dashed projection + goal line. */
export function LineChart({
  series, projection = [], goal, width = 320, height = 150, unit = '',
}: {
  series: number[]; projection?: number[]; goal?: number; width?: number; height?: number; unit?: string;
}) {
  const t = useTheme();
  const all = [...series, ...projection, ...(goal != null ? [goal] : [])];
  const min = Math.min(...all) - 0.6;
  const max = Math.max(...all) + 0.6;
  const n = series.length + Math.max(0, projection.length - 1);
  const px = (i: number) => 8 + (i / Math.max(1, n - 1)) * (width - 16);
  const py = (v: number) => 10 + (1 - (v - min) / (max - min)) * (height - 30);

  const path = series.map((v, i) => `${i === 0 ? 'M' : 'L'} ${px(i)} ${py(v)}`).join(' ');
  const projPath = projection.length
    ? projection.map((v, i) => `${i === 0 ? 'M' : 'L'} ${px(series.length - 1 + i)} ${py(v)}`).join(' ')
    : '';

  return (
    <Svg width={width} height={height}>
      {goal != null && (
        <>
          <Line x1={0} y1={py(goal)} x2={width} y2={py(goal)} stroke={t.success} strokeWidth={1.5} strokeDasharray="5 5" opacity={0.8} />
          <SvgText x={width - 6} y={py(goal) - 5} fill={t.success} fontSize={11} fontWeight="bold" textAnchor="end">
            {`meta ${goal}${unit}`}
          </SvgText>
        </>
      )}
      {projPath !== '' && <Path d={projPath} stroke={t.accent} strokeWidth={3} strokeDasharray="6 6" fill="none" strokeLinecap="round" />}
      <Path d={path} stroke={t.primary} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {series.map((v, i) => (
        <Circle key={i} cx={px(i)} cy={py(v)} r={i === series.length - 1 ? 5.5 : 3} fill={i === series.length - 1 ? t.primary : t.card} stroke={t.primary} strokeWidth={2} />
      ))}
      <SvgText x={px(series.length - 1)} y={py(series[series.length - 1]) - 10} fill={t.text} fontSize={12} fontWeight="bold" textAnchor="middle">
        {`${series[series.length - 1]}${unit}`}
      </SvgText>
    </Svg>
  );
}

/** Tappable week bars (Lun–Dom). Tap a bar to select a day. */
export function WeekBars({
  values, labels, color, target, height = 120, selected, onSelect, format = (v: number) => `${v}`,
}: {
  values: number[]; labels: string[]; color?: string; target?: number; height?: number;
  selected?: number; onSelect?: (i: number) => void; format?: (v: number) => string;
}) {
  const t = useTheme();
  const c = color ?? t.primary;
  const max = Math.max(...values, target ?? 0, 1);
  const [local, setLocal] = useState<number | null>(null);
  const sel = selected ?? local;
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', height, gap: 8 }}>
        {values.map((v, i) => {
          const h = Math.max(6, (v / max) * (height - 24));
          const isSel = sel === i;
          return (
            <Pressable
              key={i}
              onPress={() => { setLocal(i); onSelect?.(i); }}
              style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end', height }}>
              {isSel && <T style={{ fontSize: 11, fontWeight: '800', marginBottom: 4, color: c }}>{format(v)}</T>}
              <View style={{ width: '76%', height: h, borderRadius: 9, backgroundColor: isSel ? c : c + '66', borderWidth: isSel ? 0 : 1, borderColor: c + '44' }} />
            </Pressable>
          );
        })}
      </View>
      {target != null && (
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 24 + (1 - target / max) * (height - 24) - 24, borderTopWidth: 1.5, borderColor: t.dim, borderStyle: 'dashed', opacity: 0.5 }} />
      )}
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
        {labels.map((l, i) => (
          <T key={i} style={{ flex: 1, textAlign: 'center', fontSize: 11.5, color: sel === i ? t.text : t.dim, fontWeight: sel === i ? '800' : '500' }}>
            {l}
          </T>
        ))}
      </View>
    </View>
  );
}

/** Tiny sparkline for stat cards. */
export function Sparkline({ values, width = 90, height = 30, color }: { values: number[]; width?: number; height?: number; color?: string }) {
  const t = useTheme();
  const min = Math.min(...values);
  const max = Math.max(...values);
  const d = values
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${(i / (values.length - 1)) * width} ${height - 3 - ((v - min) / Math.max(0.001, max - min)) * (height - 6)}`)
    .join(' ');
  return (
    <Svg width={width} height={height}>
      <Path d={d} stroke={color ?? t.accent} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
