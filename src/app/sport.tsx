// Deporte — pick your sport (from ultra-soft to intense), see this week's
// sessions and how activity feeds your calorie budget.

import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, SPORTS, WEEK_WORKOUTS, sportById } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

const LEVELS: { id: string; label: string; emoji: string }[] = [
  { id: 'ultra suave', label: 'Ultra suave', emoji: '🌱' },
  { id: 'suave', label: 'Suave', emoji: '🍃' },
  { id: 'medio', label: 'Medio', emoji: '🔥' },
  { id: 'intenso', label: 'Intenso', emoji: '⚡' },
];

export default function SportScreen() {
  const t = useTheme();
  const router = useRouter();

  return (
    <Screen title="Deporte 🏃" subtitle="Cualquier movimiento cuenta. Elige tu nivel: de pasear al triatlón.">
      {/* This week */}
      <SectionTitle>Esta semana</SectionTitle>
      {WEEK_WORKOUTS.map((w) => {
        const s = sportById(w.sportId)!;
        return (
          <Card key={`${w.day}-${w.sportId}`} style={{ marginBottom: 8, paddingVertical: 11 }} onPress={() => router.push(`/sportdetail/${s.id}` as never)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <T style={{ fontSize: 13, fontWeight: '900', color: w.hecho ? t.success : t.primary, width: 40 }}>{DAYS[w.day]}</T>
              <Sticker id={s.sticker} size={32} />
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 15, fontWeight: '800' }}>{s.nombre} · {w.min} min</T>
                <T style={{ fontSize: 12, color: t.dim }}>{w.hora} · ≈ {Math.round((s.kcalHora * w.min) / 60)} kcal</T>
              </View>
              <T style={{ fontSize: 15, fontWeight: '900', color: w.hecho ? t.success : t.faint }}>{w.hecho ? '✓ hecho' : 'pendiente'}</T>
            </View>
          </Card>
        );
      })}

      {/* Catalog by level */}
      {LEVELS.map((lvl) => (
        <View key={lvl.id}>
          <SectionTitle>{lvl.emoji} {lvl.label}</SectionTitle>
          {SPORTS.filter((s) => s.nivel === (lvl.id as never)).map((s) => (
            <Card key={s.id} style={{ marginBottom: 8 }} onPress={() => router.push(`/sportdetail/${s.id}` as never)}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Sticker id={s.sticker} size={44} />
                <View style={{ flex: 1 }}>
                  <T style={{ fontSize: 16, fontWeight: '800' }}>{s.nombre}</T>
                  <T style={{ fontSize: 12.5, color: t.dim, marginTop: 1 }}>≈ {s.kcalHora} kcal/h</T>
                  <T style={{ fontSize: 12, color: t.sport, marginTop: 2, fontWeight: '700' }}>{s.apto}</T>
                </View>
                <T style={{ fontSize: 20, color: t.faint }}>›</T>
              </View>
            </Card>
          ))}
        </View>
      ))}

      <T style={{ fontSize: 12.5, color: t.faint, textAlign: 'center', marginTop: 14, lineHeight: 18 }}>
        Al elegir un deporte nuevo, la IA lo analiza una vez y crea su ficha{'\n'}para todos los usuarios: kcal, riesgos y material recomendado.
      </T>
    </Screen>
  );
}
