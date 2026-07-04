// Perfil — health profile summary, Apple Salud connection, collections,
// supplies recommendations and app settings entry points.

import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { Sparkline } from '@/components/charts';
import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, SectionTitle, T, Title } from '@/components/ui';
import { HEALTHKIT, PROFILE, STICKER_CATALOG, SUPPLIES } from '@/data/mock';
import { useApp, useBrand, useTheme } from '@/state/AppContext';

function RowLink({ emoji, title, sub, onPress }: { emoji: string; title: string; sub: string; onPress: () => void }) {
  const t = useTheme();
  return (
    <Card style={{ marginBottom: 10, paddingVertical: 13 }} onPress={onPress}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <T style={{ fontSize: 26 }}>{emoji}</T>
        <View style={{ flex: 1 }}>
          <T style={{ fontSize: 16, fontWeight: '800' }}>{title}</T>
          <T style={{ fontSize: 12.5, color: t.dim, marginTop: 1 }}>{sub}</T>
        </View>
        <T style={{ fontSize: 20, color: t.faint }}>›</T>
      </View>
    </Card>
  );
}

export default function PerfilScreen() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { collected, premium } = useApp();

  return (
    <ScreenBG>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingTop: insets.top + 10, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
            <CornerButton glyph="⚙︎" onPress={() => router.push('/settings')} />
          </View>

          <View style={{ alignItems: 'center', marginTop: 4 }}>
            <Sticker id={brand.mascot} size={72} />
            <Title style={{ marginTop: 10 }}>{PROFILE.nombre}</Title>
            <T style={{ color: t.dim, fontSize: 14 }}>
              {PROFILE.edad} años · {PROFILE.alturaCm} cm · {PROFILE.pesoKg} kg
            </T>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
              <View style={{ backgroundColor: t.primary + '22', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 }}>
                <T style={{ fontSize: 12.5, fontWeight: '800', color: t.primary }}>Objetivo: {PROFILE.pesoObjetivoKg} kg</T>
              </View>
              <View style={{ backgroundColor: (premium ? t.success : t.warning) + '22', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 }}>
                <T style={{ fontSize: 12.5, fontWeight: '800', color: premium ? t.success : t.warning }}>
                  {premium ? `💎 ${brand.name}+` : 'Plan gratis'}
                </T>
              </View>
            </View>
          </View>

          {/* Apple Salud */}
          <SectionTitle>Salud conectada ❤️</SectionTitle>
          <Card onPress={() => router.push('/health')}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <T style={{ fontSize: 15.5, fontWeight: '800' }}>Apple Salud</T>
                  <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: t.success }} />
                  <T style={{ fontSize: 12, color: t.success, fontWeight: '700' }}>conectado</T>
                </View>
                <T style={{ fontSize: 12.5, color: t.dim, marginTop: 3 }}>
                  {HEALTHKIT.hoy.pasos.toLocaleString('es-ES')} pasos · {HEALTHKIT.hoy.fcReposo} ppm reposo · {HEALTHKIT.hoy.suenoHoras} h sueño
                </T>
              </View>
              <Sparkline values={HEALTHKIT.pasosSemana} color={t.sport} />
            </View>
          </Card>

          <SectionTitle>Tu mundo {brand.name} 🌍</SectionTitle>
          <RowLink emoji="🎯" title="Objetivos" sub="4 post-its activos · peso, fuerza, 10K, sueño" onPress={() => router.push('/goals')} />
          <RowLink emoji="🌟" title="Álbum de pegatinas" sub={`${collected.size} de ${STICKER_CATALOG.length} coleccionadas`} onPress={() => router.push('/stickers')} />
          <RowLink emoji="📊" title="Estadísticas de la semana" sub="Sedentarismo, deporte y líquidos" onPress={() => router.push('/stats')} />
          <RowLink emoji="❤️" title="Ficha de salud completa" sub="Condiciones, lesiones y datos en tiempo real" onPress={() => router.push('/health')} />

          {/* Supplies */}
          <SectionTitle>Suministros recomendados 🛒</SectionTitle>
          <T style={{ fontSize: 12.5, color: t.faint, marginBottom: 10, lineHeight: 18 }}>
            Sugerencias de la IA según tus deportes, lesiones y presupuesto (50 €/mes).
          </T>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
            {SUPPLIES.map((s) => (
              <View key={s.id} style={{ width: 190, backgroundColor: t.card, borderRadius: 20, borderWidth: 1, borderColor: t.border, padding: 14 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                  <Sticker id={s.sticker} size={34} />
                  <T style={{ fontSize: 15, fontWeight: '900', color: t.primary }}>{s.precio}</T>
                </View>
                <T style={{ fontSize: 14, fontWeight: '800', marginTop: 8 }}>{s.nombre}</T>
                <T style={{ fontSize: 11.5, color: t.dim, marginTop: 4, lineHeight: 16 }} numberOfLines={3}>{s.porQue}</T>
              </View>
            ))}
          </ScrollView>

          <Pressable onPress={() => router.push('/settings/pitch' as never)}>
            <T style={{ textAlign: 'center', color: t.faint, fontSize: 12.5, marginTop: 22 }}>
              {brand.name} · hecho con 💛 · v0.1.0 «mordisquito»
            </T>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenBG>
  );
}
