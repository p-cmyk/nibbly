// Decorative background system: gradient + photographic noise + twinkling
// stars + Arc-style wave dividers. Which layers render is decided per-theme.

import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View, useWindowDimensions } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useStars, useTheme } from '@/state/AppContext';

// Deterministic PRNG so decorative layers are stable across re-renders
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Film-grain noise made of tiny deterministic specks. */
export function NoiseOverlay({ opacity = 0.05 }: { opacity?: number }) {
  const { width, height } = useWindowDimensions();
  const specks = useMemo(() => {
    const rnd = mulberry32(1234);
    return Array.from({ length: 420 }, (_, i) => ({
      key: i,
      x: rnd() * width,
      y: rnd() * height,
      r: 0.4 + rnd() * 0.9,
      dark: rnd() > 0.5,
    }));
  }, [width, height]);
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity }]}>
      <Svg width={width} height={height}>
        {specks.map((s) => (
          <Circle key={s.key} cx={s.x} cy={s.y} r={s.r} fill={s.dark ? '#000' : '#FFF'} />
        ))}
      </Svg>
    </View>
  );
}

function Twinkle({ x, y, size, delay, color }: { x: number; y: number; size: number; delay: number; color: string }) {
  const v = useRef(new Animated.Value(0.2)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(v, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(v, { toValue: 0.15, duration: 1600, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v, delay]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute', left: x, top: y, width: size, height: size,
        borderRadius: size / 2, backgroundColor: color, opacity: v,
        shadowColor: color, shadowOpacity: 0.9, shadowRadius: 4, shadowOffset: { width: 0, height: 0 },
      }}
    />
  );
}

/** Animated starfield for dark themes (Midnight, Seoul) or when forced on. */
export function StarField({ count = 34 }: { count?: number }) {
  const { width, height } = useWindowDimensions();
  const t = useTheme();
  const stars = useMemo(() => {
    const rnd = mulberry32(77);
    return Array.from({ length: count }, (_, i) => ({
      key: i,
      x: rnd() * width,
      y: rnd() * height * 0.85,
      size: 1.5 + rnd() * 2.6,
      delay: Math.floor(rnd() * 3000),
      big: rnd() > 0.85,
    }));
  }, [width, height, count]);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {stars.map((s) => (
        <Twinkle key={s.key} x={s.x} y={s.y} size={s.big ? s.size * 1.8 : s.size} delay={s.delay} color={s.big ? t.accent : '#FFFFFF'} />
      ))}
    </View>
  );
}

/** Arc-browser-style wave divider. Place between sections; flip to invert. */
export function WaveDivider({ color, height = 26, flip = false }: { color: string; height?: number; flip?: boolean }) {
  const { width } = useWindowDimensions();
  return (
    <View style={{ height, transform: flip ? [{ scaleY: -1 }] : undefined }} pointerEvents="none">
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <Path
          d={`M0 ${height * 0.55} Q ${width * 0.12} 0 ${width * 0.25} ${height * 0.5} T ${width * 0.5} ${height * 0.5} T ${width * 0.75} ${height * 0.5} T ${width} ${height * 0.45} L ${width} ${height} L 0 ${height} Z`}
          fill={color}
        />
      </Svg>
    </View>
  );
}

/** Full-screen themed background: gradient + optional noise + optional stars. */
export function ScreenBG({ children }: { children?: React.ReactNode }) {
  const t = useTheme();
  const stars = useStars();
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <LinearGradient colors={[t.bg, t.bg2]} style={StyleSheet.absoluteFill} />
      {t.noise && <NoiseOverlay opacity={t.dark ? 0.07 : 0.05} />}
      {stars && <StarField />}
      {children}
    </View>
  );
}

/** Decorative blob for headers/cards (soft organic shape). */
export function Blob({ color, size = 160, style }: { color: string; size?: number; style?: object }) {
  return (
    <View pointerEvents="none" style={[{ position: 'absolute', opacity: 0.5 }, style]}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Path d="M50 6 Q82 10 90 42 Q96 72 68 86 Q40 98 20 78 Q2 58 12 32 Q22 8 50 6 Z" fill={color} />
      </Svg>
    </View>
  );
}
