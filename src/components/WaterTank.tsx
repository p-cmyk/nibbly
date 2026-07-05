// Draggable water tank — inspired by the Apple Watch water-level easter egg.
// Drag up/down anywhere on the tank to set today's intake; waves follow.

import React, { useMemo, useRef, useState } from 'react';
import { PanResponder, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { T } from '@/components/ui';
import { useTheme } from '@/state/AppContext';

export function WaterTank({
  ml, target, onChange, width = 300, height = 340,
}: {
  ml: number; target: number; onChange: (ml: number) => void; width?: number; height?: number;
}) {
  const t = useTheme();
  const [drag, setDrag] = useState<number | null>(null);
  const startMl = useRef(0);
  const value = drag ?? ml;
  const pct = Math.max(0, Math.min(1, value / Math.max(1, target * 1.4)));
  const level = height - pct * (height - 40);

  const pan = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onStartShouldSetPanResponderCapture: () => true,
        onMoveShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponderCapture: () => true,
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => { startMl.current = ml; },
        onPanResponderMove: (_e, g) => {
          const deltaMl = (-g.dy / (height - 40)) * target * 1.4;
          const next = Math.round(Math.max(0, Math.min(target * 1.4, startMl.current + deltaMl)) / 50) * 50;
          setDrag(next);
        },
        onPanResponderRelease: (_e, g) => {
          const deltaMl = (-g.dy / (height - 40)) * target * 1.4;
          const next = Math.round(Math.max(0, Math.min(target * 1.4, startMl.current + deltaMl)) / 50) * 50;
          setDrag(null);
          onChange(next);
        },
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ml, target, height],
  );

  const wave = (offset: number, amp: number) =>
    `M0 ${level + offset} Q ${width * 0.15} ${level + offset - amp} ${width * 0.3} ${level + offset} T ${width * 0.6} ${level + offset} T ${width * 0.9} ${level + offset} T ${width * 1.2} ${level + offset} L ${width} ${height} L 0 ${height} Z`;

  const done = value >= target;

  return (
    <View
      {...pan.panHandlers}
      style={{
        width, height, borderRadius: 36, overflow: 'hidden',
        backgroundColor: t.card, borderWidth: 2, borderColor: t.border,
        alignSelf: 'center',
      }}>
      <Svg width={width} height={height} style={{ position: 'absolute' }}>
        <Path d={wave(10, 10)} fill={t.water} opacity={0.35} />
        <Path d={wave(0, 14)} fill={t.water} opacity={0.85} />
      </Svg>
      {/* target line + label */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute', left: 12, right: 12,
          top: height - (target / (target * 1.4)) * (height - 40),
          borderTopWidth: 2, borderColor: t.text, borderStyle: 'dashed', opacity: 0.4,
        }}>
        <View style={{ alignSelf: 'flex-end', backgroundColor: t.card, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4, borderWidth: 1, borderColor: t.border }}>
          <T style={{ fontSize: 11, fontWeight: '800' }}>🎯 objetivo {(target / 1000).toFixed(1).replace('.', ',')} L</T>
        </View>
      </View>
      <View pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <T style={{ fontSize: 15, fontWeight: '700', opacity: 0.75 }}>{done ? '¡Objetivo cumplido! 🎉' : 'Arrastra para ajustar'}</T>
        <T style={{ fontSize: 52, fontWeight: '900', letterSpacing: -1.5 }}>
          {(value / 1000).toFixed(2).replace('.', ',')} L
        </T>
        <T style={{ fontSize: 15, fontWeight: '600', opacity: 0.75 }}>de {(target / 1000).toFixed(1).replace('.', ',')} L 💧</T>
      </View>
    </View>
  );
}
