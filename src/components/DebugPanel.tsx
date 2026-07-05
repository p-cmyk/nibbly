// Floating debug panel: draggable ball ⇄ expandable window.
// Toggle with the "R" key (web/desktop) or from Ajustes on the phone.
// Contains: page navigator, brand identity switcher, theme switcher, effects.

import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, PanResponder, Platform, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { BRAND_LIST } from '@/brand/brands';
import { Sticker } from '@/components/Sticker';
import { Chip, T } from '@/components/ui';
import { useApp, useTheme } from '@/state/AppContext';
import { THEME_LIST } from '@/theme/themes';

export const ALL_ROUTES: { path: string; label: string; emoji: string }[] = [
  { path: '/', label: 'Hoy (dashboard)', emoji: '🏠' },
  { path: '/plan', label: 'Plan semanal', emoji: '📅' },
  { path: '/coach', label: 'Coach IA (hub)', emoji: '✨' },
  { path: '/perfil', label: 'Perfil', emoji: '🙂' },
  { path: '/input', label: 'Registro rápido (+)', emoji: '➕' },
  { path: '/water', label: 'Agua (tanque)', emoji: '💧' },
  { path: '/sport', label: 'Deporte', emoji: '🏃' },
  { path: '/supplements', label: 'Suplementos', emoji: '💊' },
  { path: '/goals', label: 'Objetivos (post-its)', emoji: '🎯' },
  { path: '/stats', label: 'Estadísticas semana', emoji: '📊' },
  { path: '/health', label: 'Ficha de salud', emoji: '❤️' },
  { path: '/stickers', label: 'Álbum de pegatinas', emoji: '🌟' },
  { path: '/chat/new', label: 'Chat IA (nuevo)', emoji: '💬' },
  { path: '/chat/s1', label: 'Chat IA (histórico)', emoji: '🗂️' },
  { path: '/voice', label: 'Conversación por voz', emoji: '🎙️' },
  { path: '/camera', label: 'Captura foto/vídeo IA', emoji: '📸' },
  { path: '/barcode', label: 'Escáner código de barras', emoji: '🏷️' },
  { path: '/doctor', label: 'Doctora IA · Decisiones', emoji: '🩺' },
  { path: '/paywall', label: 'Suscripción (paywall)', emoji: '💎' },
  { path: '/food/pollo', label: 'Ficha alimento', emoji: '🍗' },
  { path: '/meal/4-almuerzo', label: 'Ficha comida', emoji: '🍽️' },
  { path: '/sportdetail/correr', label: 'Ficha deporte', emoji: '👟' },
  { path: '/suppdetail/omega3', label: 'Ficha suplemento', emoji: '🐟' },
  { path: '/editor/omega3', label: 'Editor de periodicidad', emoji: '🗓️' },
  { path: '/onboarding', label: 'Onboarding', emoji: '👋' },
  { path: '/settings', label: 'Ajustes', emoji: '⚙️' },
  { path: '/settings/pitch', label: 'Pitch deck (inversores)', emoji: '🚀' },
];

export function DebugPanel() {
  const { width, height } = useWindowDimensions();
  const t = useTheme();
  const router = useRouter();
  const app = useApp();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'paginas' | 'marca' | 'tema'>('paginas');
  const pos = useRef(new Animated.ValueXY({ x: width - 66, y: height * 0.62 })).current;
  const moved = useRef(false);

  // "R" key toggles the panel on web/desktop
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const fn = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'r' || e.key === 'R') setOpen((o) => !o);
    };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_e, g) => Math.abs(g.dx) + Math.abs(g.dy) > 6,
      onPanResponderGrant: () => {
        moved.current = false;
        pos.extractOffset();
      },
      onPanResponderMove: (_e, g) => {
        moved.current = true;
        pos.setValue({ x: g.dx, y: g.dy });
      },
      onPanResponderRelease: () => pos.flattenOffset(),
    }),
  ).current;

  if (!app.debugBall && !open) return null;

  const go = (path: string) => {
    setOpen(false);
    router.push(path as never);
  };

  return (
    <>
      {/* Floating ball */}
      {!open && app.debugBall && (
        <Animated.View
          {...pan.panHandlers}
          style={{ position: 'absolute', transform: pos.getTranslateTransform(), zIndex: 999 }}>
          <Pressable
            onPress={() => { if (!moved.current) setOpen(true); }}
            style={{
              width: 52, height: 52, borderRadius: 26, backgroundColor: t.primary,
              alignItems: 'center', justifyContent: 'center',
              borderWidth: 3, borderColor: '#FFFFFF88',
              shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 8, shadowOffset: { width: 0, height: 4 },
              elevation: 8,
            }}>
            <T style={{ fontSize: 22 }}>🛠️</T>
          </Pressable>
        </Animated.View>
      )}

      {/* Expanded window */}
      {open && (
        <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999, elevation: 999, alignItems: 'center', justifyContent: 'center', backgroundColor: '#00000066', padding: 18 }}>
          <View style={{ width: '100%', maxWidth: 420, maxHeight: height * 0.78, borderRadius: 28, backgroundColor: t.card, borderWidth: 1, borderColor: t.border, overflow: 'hidden' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderBottomWidth: 1, borderColor: t.border }}>
              <T style={{ fontWeight: '900', fontSize: 17 }}>🛠️ Panel de debug</T>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Pressable onPress={() => { setOpen(false); }} hitSlop={8} style={{ backgroundColor: t.card2, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
                  <T style={{ fontWeight: '800', fontSize: 13 }}>— bola</T>
                </Pressable>
                <Pressable onPress={() => { setOpen(false); app.setDebugBall(false); }} hitSlop={8} style={{ backgroundColor: t.danger + '22', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
                  <T style={{ fontWeight: '800', fontSize: 13, color: t.danger }}>✕ cerrar</T>
                </Pressable>
              </View>
            </View>

            <View style={{ flexDirection: 'row', padding: 10, gap: 0 }}>
              <Chip label="📄 Páginas" active={tab === 'paginas'} onPress={() => setTab('paginas')} />
              <Chip label="🎀 Marca" active={tab === 'marca'} onPress={() => setTab('marca')} />
              <Chip label="🎨 Tema" active={tab === 'tema'} onPress={() => setTab('tema')} />
            </View>

            <ScrollView style={{ paddingHorizontal: 14 }} contentContainerStyle={{ paddingBottom: 18 }}>
              {tab === 'paginas' && (
                <View>
                  {ALL_ROUTES.map((r) => (
                    <Pressable
                      key={r.path}
                      onPress={() => go(r.path)}
                      style={({ pressed }) => ({
                        flexDirection: 'row', alignItems: 'center', gap: 10,
                        paddingVertical: 10, paddingHorizontal: 8, borderRadius: 12,
                        backgroundColor: pressed ? t.card2 : 'transparent',
                      })}>
                      <T style={{ fontSize: 17 }}>{r.emoji}</T>
                      <T style={{ fontSize: 14.5, fontWeight: '600', flex: 1 }}>{r.label}</T>
                      <T style={{ color: t.faint, fontSize: 12 }}>{r.path}</T>
                    </Pressable>
                  ))}
                </View>
              )}

              {tab === 'marca' && (
                <View style={{ gap: 10 }}>
                  {BRAND_LIST.map((b) => (
                    <Pressable
                      key={b.id}
                      onPress={() => app.setBrandId(b.id)}
                      style={{
                        flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 18,
                        backgroundColor: app.brandId === b.id ? b.c1 + '22' : t.card2,
                        borderWidth: 2, borderColor: app.brandId === b.id ? b.c1 : t.border,
                      }}>
                      <Sticker id={b.mascot} size={40} />
                      <View style={{ flex: 1 }}>
                        <T style={{ fontWeight: '900', fontSize: 16 }}>{b.name}</T>
                        <T style={{ color: t.dim, fontSize: 12.5 }}>{b.tagline}</T>
                        <T style={{ color: t.faint, fontSize: 11.5, marginTop: 2 }} numberOfLines={2}>{b.story}</T>
                      </View>
                      <View style={{ gap: 4 }}>
                        <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: b.c1 }} />
                        <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: b.c2 }} />
                      </View>
                    </Pressable>
                  ))}
                </View>
              )}

              {tab === 'tema' && (
                <View>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                    {THEME_LIST.map((th) => (
                      <Pressable
                        key={th.id}
                        onPress={() => app.setThemeId(th.id)}
                        style={{
                          width: '31%', borderRadius: 16, padding: 10, alignItems: 'center',
                          backgroundColor: th.bg, borderWidth: 2.5,
                          borderColor: app.themeId === th.id ? th.primary : t.border,
                        }}>
                        <T style={{ fontSize: 20 }}>{th.emoji}</T>
                        <T style={{ fontSize: 12, fontWeight: '800', color: th.text }}>{th.name}</T>
                        <View style={{ flexDirection: 'row', gap: 3, marginTop: 5 }}>
                          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: th.primary }} />
                          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: th.accent }} />
                          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: th.card, borderWidth: 1, borderColor: '#0002' }} />
                        </View>
                      </Pressable>
                    ))}
                  </View>

                  <T style={{ fontWeight: '800', marginTop: 16, marginBottom: 8 }}>✨ Estrellas</T>
                  <View style={{ flexDirection: 'row' }}>
                    <Chip label="Auto" active={app.starsMode === 'auto'} onPress={() => app.setStarsMode('auto')} />
                    <Chip label="Siempre" active={app.starsMode === 'on'} onPress={() => app.setStarsMode('on')} />
                    <Chip label="Nunca" active={app.starsMode === 'off'} onPress={() => app.setStarsMode('off')} />
                  </View>

                  <T style={{ fontWeight: '800', marginTop: 16, marginBottom: 8 }}>💎 Suscripción</T>
                  <View style={{ flexDirection: 'row' }}>
                    <Chip label="Gratis" active={!app.premium} onPress={() => app.setPremium(false)} />
                    <Chip label="Premium (IA)" active={app.premium} onPress={() => app.setPremium(true)} />
                  </View>
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      )}
    </>
  );
}
