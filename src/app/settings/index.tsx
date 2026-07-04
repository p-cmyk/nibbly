// Ajustes — theme & brand pickers, effects, subscription, debug and extras.

import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';

import { BRAND_LIST } from '@/brand/brands';
import { Sticker } from '@/components/Sticker';
import { Card, Chip, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { useApp, useBrand, useTheme } from '@/state/AppContext';
import { THEME_LIST } from '@/theme/themes';

export default function SettingsScreen() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const app = useApp();

  return (
    <Screen title="Ajustes ⚙️" subtitle="Tu app, a tu gusto: colores, marca, efectos y más.">
      {/* Themes */}
      <SectionTitle>🎨 Diseño y color</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 9 }}>
        {THEME_LIST.map((th) => (
          <Pressable
            key={th.id}
            onPress={() => app.setThemeId(th.id)}
            style={{
              width: '31%', borderRadius: 18, padding: 12, alignItems: 'center',
              backgroundColor: th.bg,
              borderWidth: 2.5, borderColor: app.themeId === th.id ? th.primary : t.border,
            }}>
            <T style={{ fontSize: 22 }}>{th.emoji}</T>
            <T style={{ fontSize: 12.5, fontWeight: '800', color: th.text, marginTop: 2 }}>{th.name}</T>
            <View style={{ flexDirection: 'row', gap: 4, marginTop: 6 }}>
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: th.primary }} />
              <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: th.accent }} />
            </View>
            {app.themeId === th.id && (
              <T style={{ fontSize: 10.5, fontWeight: '900', color: th.primary, marginTop: 5 }}>✓ ACTIVO</T>
            )}
          </Pressable>
        ))}
      </View>

      <SectionTitle>✨ Efecto estrellas</SectionTitle>
      <View style={{ flexDirection: 'row' }}>
        <Chip label="Auto (según tema)" active={app.starsMode === 'auto'} onPress={() => app.setStarsMode('auto')} />
        <Chip label="Siempre" active={app.starsMode === 'on'} onPress={() => app.setStarsMode('on')} />
        <Chip label="Nunca" active={app.starsMode === 'off'} onPress={() => app.setStarsMode('off')} />
      </View>
      <T style={{ fontSize: 12, color: t.faint, marginTop: 6 }}>Midnight y Seoul traen estrellas de serie; puedes forzarlas en cualquier tema.</T>

      {/* Brand */}
      <SectionTitle>🎀 Identidad de marca</SectionTitle>
      <View style={{ flexDirection: 'row', gap: 9 }}>
        {BRAND_LIST.map((b) => (
          <Pressable
            key={b.id}
            onPress={() => app.setBrandId(b.id)}
            style={{
              flex: 1, alignItems: 'center', borderRadius: 18, paddingVertical: 12,
              backgroundColor: app.brandId === b.id ? b.c1 + '22' : t.card,
              borderWidth: 2, borderColor: app.brandId === b.id ? b.c1 : t.border,
            }}>
            <Sticker id={b.mascot} size={36} plate={false} />
            <T style={{ fontSize: 12.5, fontWeight: '900', marginTop: 4 }}>{b.name}</T>
          </Pressable>
        ))}
      </View>
      <T style={{ fontSize: 12, color: t.faint, marginTop: 6 }}>Cambiar de marca cambia mascota, textos y tema por defecto. Compara las 4 y quédate con tu favorita.</T>

      {/* Subscription */}
      <SectionTitle>💎 Suscripción</SectionTitle>
      <Card onPress={() => router.push('/paywall')}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <T style={{ fontSize: 15.5, fontWeight: '800' }}>{app.premium ? `${brand.name}+ activo 💎` : 'Plan gratis'}</T>
            <T style={{ fontSize: 12.5, color: t.dim, marginTop: 2 }}>
              {app.premium ? 'IA completa: doctora, foto-registro y voz.' : 'Pásate a Plus para la IA completa.'}
            </T>
          </View>
          <T style={{ fontSize: 20, color: t.faint }}>›</T>
        </View>
      </Card>

      {/* More */}
      <SectionTitle>🧰 Más</SectionTitle>
      {[
        { e: '🛠️', title: 'Panel de debug', sub: app.debugBall ? 'Bola flotante visible (o pulsa R en web)' : 'Oculto — toca para mostrar la bola', go: () => app.setDebugBall(true) },
        { e: '👋', title: 'Ver onboarding', sub: 'La bienvenida de 4 pantallas', go: () => router.push('/onboarding') },
        { e: '🚀', title: 'Pitch para inversores', sub: 'Presentación pre-seed completa', go: () => router.push('/settings/pitch' as never) },
        { e: '❤️', title: 'Salud y privacidad', sub: 'Qué leemos de Apple Salud y por qué', go: () => router.push('/health') },
      ].map((it) => (
        <Card key={it.title} style={{ marginBottom: 9, paddingVertical: 13 }} onPress={it.go}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <T style={{ fontSize: 24 }}>{it.e}</T>
            <View style={{ flex: 1 }}>
              <T style={{ fontSize: 15, fontWeight: '800' }}>{it.title}</T>
              <T style={{ fontSize: 12, color: t.dim, marginTop: 1 }}>{it.sub}</T>
            </View>
            <T style={{ fontSize: 20, color: t.faint }}>›</T>
          </View>
        </Card>
      ))}

      <Card style={{ marginTop: 6 }}>
        <T style={{ fontSize: 13.5, fontWeight: '800' }}>Sobre {brand.name}</T>
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 4, lineHeight: 18 }}>{brand.story}</T>
        <T style={{ fontSize: 11.5, color: t.faint, marginTop: 8 }}>v0.1.0 «mordisquito» · hecho con Expo + mucho 💛</T>
      </Card>

      <PillButton label="Cerrar sesión (demo)" tone="outline" style={{ marginTop: 14 }} />
    </Screen>
  );
}
