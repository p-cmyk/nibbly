// Core UI kit: screen scaffold with Apple-style corner buttons, cards, chips,
// progress rings and macro bars. All themed via useTheme().

import { useRouter } from 'expo-router';
import React from 'react';
import {
  Platform, Pressable, ScrollView, StyleSheet, Text, TextStyle, View, ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import { ScreenBG } from '@/components/backgrounds';
import { useTheme } from '@/state/AppContext';

export const FONT = Platform.select({ ios: 'ui-rounded', default: 'sans-serif-medium' });

// ---------- Text helpers ----------

export function T({ style, children, ...rest }: React.ComponentProps<typeof Text>) {
  const t = useTheme();
  return (
    <Text {...rest} style={[{ color: t.text, fontFamily: FONT }, style]}>
      {children}
    </Text>
  );
}

export function Title({ children, style }: { children: React.ReactNode; style?: TextStyle }) {
  return <T style={[{ fontSize: 30, fontWeight: '800', letterSpacing: -0.5 }, style]}>{children}</T>;
}

export function SectionTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 22, marginBottom: 10 }}>
      <T style={{ fontSize: 19, fontWeight: '800' }}>{children}</T>
      {right}
      {!right && <View />}
      {false && <Text style={{ color: t.dim }} />}
    </View>
  );
}

// ---------- Buttons ----------

/** Big round corner button, modern-iOS style (back chevron / ellipsis / any glyph). */
export function CornerButton({ glyph, onPress, style }: { glyph: string; onPress?: () => void; style?: ViewStyle }) {
  const t = useTheme();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={({ pressed }) => [
        {
          width: 44, height: 44, borderRadius: 22,
          backgroundColor: t.card, borderWidth: 1, borderColor: t.border,
          alignItems: 'center', justifyContent: 'center',
          shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
          elevation: 2, opacity: pressed ? 0.6 : 1,
        },
        style,
      ]}>
      <T style={{ fontSize: 19, fontWeight: '700' }}>{glyph}</T>
    </Pressable>
  );
}

export function PillButton({
  label, onPress, tone = 'primary', small = false, style,
}: {
  label: string; onPress?: () => void; tone?: 'primary' | 'soft' | 'outline'; small?: boolean; style?: ViewStyle;
}) {
  const t = useTheme();
  const bg = tone === 'primary' ? t.primary : tone === 'soft' ? t.card2 : 'transparent';
  const fg = tone === 'primary' ? t.onPrimary : t.text;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        {
          backgroundColor: bg,
          borderWidth: tone === 'outline' ? 1.5 : 0,
          borderColor: t.border,
          paddingVertical: small ? 8 : 14,
          paddingHorizontal: small ? 14 : 22,
          borderRadius: 999,
          alignItems: 'center',
          opacity: pressed ? 0.7 : 1,
          shadowColor: tone === 'primary' ? t.primary : '#000',
          shadowOpacity: tone === 'primary' ? 0.35 : 0,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: 4 },
          elevation: tone === 'primary' ? 3 : 0,
        },
        style,
      ]}>
      <Text style={{ color: fg, fontFamily: FONT, fontWeight: '800', fontSize: small ? 13 : 16 }}>{label}</Text>
    </Pressable>
  );
}

export function Chip({ label, active = false, onPress, color }: { label: string; active?: boolean; onPress?: () => void; color?: string }) {
  const t = useTheme();
  const c = color ?? t.primary;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        paddingVertical: 7, paddingHorizontal: 14, borderRadius: 999, marginRight: 8,
        backgroundColor: active ? c : t.card,
        borderWidth: 1, borderColor: active ? c : t.border,
        opacity: pressed ? 0.7 : 1,
      })}>
      <Text style={{ color: active ? '#FFF' : t.dim, fontFamily: FONT, fontWeight: '700', fontSize: 13 }}>{label}</Text>
    </Pressable>
  );
}

// ---------- Surfaces ----------

export function Card({ children, style, onPress, tone = 'card' }: { children: React.ReactNode; style?: ViewStyle; onPress?: () => void; tone?: 'card' | 'card2' }) {
  const t = useTheme();
  const inner = (
    <View
      style={[
        {
          backgroundColor: t[tone], borderRadius: t.radius, padding: 16,
          borderWidth: 1, borderColor: t.border,
          shadowColor: '#000', shadowOpacity: t.dark ? 0.3 : 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 5 },
          elevation: 2,
        },
        style,
      ]}>
      {children}
    </View>
  );
  if (!onPress) return inner;
  return (
    <Pressable onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}>
      {inner}
    </Pressable>
  );
}

// ---------- Screen scaffold ----------

export function Screen({
  title, subtitle, back = true, right, children, scroll = true, padBottom = 40,
}: {
  title?: string; subtitle?: string; back?: boolean; right?: React.ReactNode;
  children: React.ReactNode; scroll?: boolean; padBottom?: number;
}) {
  const insets = useSafeAreaInsets();
  const t = useTheme();
  const router = useRouter();
  const header = (
    <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 }}>
        {back ? <CornerButton glyph="‹" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} /> : <View style={{ width: 44 }} />}
        {right ?? <View style={{ width: 44 }} />}
      </View>
      {title != null && <Title style={{ marginTop: 14 }}>{title}</Title>}
      {subtitle != null && <T style={{ color: t.dim, fontSize: 15, marginTop: 4, lineHeight: 21 }}>{subtitle}</T>}
    </View>
  );
  return (
    <ScreenBG>
      {scroll ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: padBottom }} keyboardShouldPersistTaps="handled">
          {header}
          <View style={{ paddingHorizontal: 20 }}>{children}</View>
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          {header}
          <View style={{ flex: 1, paddingHorizontal: 20 }}>{children}</View>
        </View>
      )}
    </ScreenBG>
  );
}

// ---------- Data viz primitives ----------

export function ProgressRing({
  progress, size = 84, stroke = 10, color, track, center,
}: {
  progress: number; size?: number; stroke?: number; color?: string; track?: string; center?: React.ReactNode;
}) {
  const t = useTheme();
  const c = color ?? t.primary;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, progress));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track ?? t.border} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2} cy={size / 2} r={r} stroke={c} strokeWidth={stroke} fill="none"
          strokeDasharray={`${circ * p} ${circ}`} strokeLinecap="round"
        />
      </Svg>
      {center}
    </View>
  );
}

export function MacroBar({ prot, carb, grasa }: { prot: number; carb: number; grasa: number }) {
  const t = useTheme();
  const total = Math.max(1, prot + carb + grasa);
  const seg = (v: number, color: string, first = false, last = false) => (
    <View
      style={{
        flex: v / total, backgroundColor: color, height: 12,
        borderTopLeftRadius: first ? 6 : 0, borderBottomLeftRadius: first ? 6 : 0,
        borderTopRightRadius: last ? 6 : 0, borderBottomRightRadius: last ? 6 : 0,
      }}
    />
  );
  return (
    <View>
      <View style={{ flexDirection: 'row', gap: 2 }}>
        {seg(prot, t.sport, true)}
        {seg(carb, t.food)}
        {seg(grasa, t.supp, false, true)}
      </View>
      <View style={{ flexDirection: 'row', marginTop: 6 }}>
        {([
          [t.sport, `Prot ${prot} g`],
          [t.food, `Carb ${carb} g`],
          [t.supp, `Grasa ${grasa} g`],
        ] as const).map(([c, label]) => (
          <View key={label} style={{ flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, minWidth: 0 }}>
            <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: c }} />
            <T numberOfLines={1} style={{ fontSize: 11, color: t.dim, flexShrink: 1 }}>{label}</T>
          </View>
        ))}
      </View>
    </View>
  );
}

export function StatPill({ emoji, value, label, color }: { emoji: string; value: string; label: string; color?: string }) {
  const t = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: t.card, borderRadius: 18, borderWidth: 1, borderColor: t.border, paddingVertical: 12, alignItems: 'center' }}>
      <T style={{ fontSize: 18 }}>{emoji}</T>
      <T style={{ fontSize: 17, fontWeight: '800', marginTop: 2, color: color ?? t.text }}>{value}</T>
      <T style={{ fontSize: 11.5, color: t.dim, marginTop: 1 }}>{label}</T>
    </View>
  );
}

export const row: ViewStyle = { flexDirection: 'row', alignItems: 'center' };
export const styles = StyleSheet.create({});
