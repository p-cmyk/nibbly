// Ficha de deporte — level, burn rate, safety notes vs your health record.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, PillButton, Screen, SectionTitle, StatPill, T } from '@/components/ui';
import { DAYS, PROFILE, WEEK_WORKOUTS, sportById } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function SportDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const router = useRouter();
  const sport = sportById(id ?? 'correr') ?? sportById('correr')!;
  const sessions = WEEK_WORKOUTS.filter((w) => w.sportId === sport.id);

  return (
    <Screen right={<CornerButton glyph="⋯" onPress={() => router.push(`/editor/${sport.id}` as never)} />}>
      <View style={{ alignItems: 'center', marginTop: 6 }}>
        <Sticker id={sport.sticker} size={110} />
        <T style={{ fontSize: 28, fontWeight: '900', marginTop: 14 }}>{sport.nombre}</T>
        <View style={{ backgroundColor: t.sport + '2A', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: 6 }}>
          <T style={{ fontSize: 12.5, fontWeight: '800', color: t.sport }}>NIVEL {sport.nivel.toUpperCase()}</T>
        </View>
        <T style={{ fontSize: 14, color: t.dim, textAlign: 'center', marginTop: 10, lineHeight: 20 }}>{sport.desc}</T>
      </View>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 18 }}>
        <StatPill emoji="🔥" value={`${sport.kcalHora}`} label="kcal / hora" color={t.food} />
        <StatPill emoji="⏱️" value={sessions.length ? `${sessions.reduce((a, w) => a + w.min, 0)}'` : '0'} label="esta semana" color={t.sport} />
        <StatPill emoji="🎯" value={sport.id === 'correr' ? '10K' : '—'} label="objetivo ligado" color={t.primary} />
      </View>

      <SectionTitle>Para ti, {PROFILE.nombre} 🧬</SectionTitle>
      <Card style={{ backgroundColor: t.sport + (t.dark ? '22' : '14'), borderColor: t.sport + '55' }}>
        <T style={{ fontSize: 14, lineHeight: 20 }}>{sport.apto}</T>
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 8, lineHeight: 18 }}>
          Análisis cruzado con tu ficha: lumbalgia leve + esguince de tobillo (2024). La IA ajusta volumen e intensidad a tu historial.
        </T>
      </Card>

      {sessions.length > 0 && (
        <>
          <SectionTitle>Sesiones planificadas</SectionTitle>
          {sessions.map((w) => (
            <Card key={w.day} style={{ marginBottom: 8, paddingVertical: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <T style={{ fontSize: 14, fontWeight: '900', color: t.primary, width: 46 }}>{DAYS[w.day]}</T>
                <View style={{ flex: 1 }}>
                  <T style={{ fontSize: 14.5, fontWeight: '800' }}>{w.hora} · {w.min} min</T>
                  <T style={{ fontSize: 12, color: t.dim }}>≈ {Math.round((sport.kcalHora * w.min) / 60)} kcal</T>
                </View>
                <T style={{ fontSize: 14, fontWeight: '900', color: w.hecho ? t.success : t.faint }}>{w.hecho ? '✓' : '·'}</T>
              </View>
            </Card>
          ))}
        </>
      )}

      <PillButton label="🗓️ Editar días, hora y duración" onPress={() => router.push(`/editor/${sport.id}` as never)} style={{ marginTop: 14 }} />
    </Screen>
  );
}
