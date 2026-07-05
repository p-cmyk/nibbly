// Hoy — the daily dashboard. Everything at a glance: calories, macros,
// water, next meal, workout, supplements, goals and the AI doctor teaser.

import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG, WaveDivider } from '@/components/backgrounds';
import { BrandLogo } from '@/components/BrandLogo';
import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, MacroBar, ProgressRing, SectionTitle, StatPill, T } from '@/components/ui';
import { PillButton } from '@/components/ui';
import {
  DAYS, GOALS, HEALTHKIT, KCAL_WEEK, PROFILE, SUPPLEMENTS, TODAY_INDEX, WEEK_WORKOUTS,
  foodById, kcalAdvice, macrosFor, mealsOfDay, sportById,
} from '@/data/mock';
import { useApp, useTheme } from '@/state/AppContext';

const SLOT_START: Record<string, string> = { desayuno: '07:00', media: '10:30', almuerzo: '13:30', merienda: '17:00', cena: '20:00' };
const SLOT_END: Record<string, string> = { desayuno: '09:00', media: '12:00', almuerzo: '15:00', merienda: '18:30', cena: '21:30' };

function minsUntil(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  const now = new Date();
  return h * 60 + m - (now.getHours() * 60 + now.getMinutes());
}
function fmtIn(mins: number) {
  if (mins <= 0) return '¡ahora!';
  const h = Math.floor(mins / 60);
  return h ? `en ${h} h ${mins % 60 > 0 ? `${mins % 60} min` : ''}`.trim() : `en ${mins} min`;
}
function fmtGap(mins: number) {
  const h = Math.floor(Math.abs(mins) / 60);
  const m = Math.abs(mins) % 60;
  return `${h ? `${h} h ` : ''}${m ? `${m} min` : ''}`.trim();
}

function TimeChip({ mins, color }: { mins: number; color: string }) {
  return (
    <View style={{ backgroundColor: color + '22', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' }}>
      <T style={{ fontSize: 12, fontWeight: '900', color }}>⏳ {fmtIn(mins)}</T>
    </View>
  );
}

export default function HoyScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { waterToday, premium } = useApp();

  const meals = mealsOfDay(TODAY_INDEX);
  const eaten = macrosFor(meals.filter((m) => m.hecho).flatMap((m) => m.items));
  const planned = macrosFor(meals.flatMap((m) => m.items));
  const nextMeal = meals.find((m) => !m.hecho);
  const workout = WEEK_WORKOUTS.find((w) => w.day === TODAY_INDEX);
  const sport = workout ? sportById(workout.sportId) : undefined;
  const kcalLeft = Math.max(0, PROFILE.objetivoKcal - eaten.kcal);
  const todaySupps = SUPPLEMENTS.filter((s) => s.dias[TODAY_INDEX]);

  return (
    <ScreenBG>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingTop: insets.top + 10, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLogo />
            <CornerButton glyph="⚙︎" onPress={() => router.push('/settings')} />
          </View>
          <T style={{ marginTop: 18, fontSize: 15, color: t.dim, fontWeight: '600' }}>
            {DAYS[TODAY_INDEX] === 'Vie' ? 'Viernes' : DAYS[TODAY_INDEX]} · semana 27
          </T>
          <T style={{ fontSize: 30, fontWeight: '900', letterSpacing: -0.6 }}>¡Hola, {PROFILE.nombre}! 🌤️</T>
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          {/* Calories ring */}
          <Card style={{ marginTop: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
              <ProgressRing
                progress={eaten.kcal / PROFILE.objetivoKcal}
                size={116}
                stroke={13}
                center={
                  <View style={{ alignItems: 'center' }}>
                    <T style={{ fontSize: 24, fontWeight: '900', letterSpacing: -0.5 }}>{eaten.kcal}</T>
                    <T style={{ fontSize: 11, color: t.dim }}>de {PROFILE.objetivoKcal} kcal</T>
                  </View>
                }
              />
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 16, fontWeight: '800' }}>Te quedan {kcalLeft} kcal 🍽️</T>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 3, lineHeight: 18 }}>
                  Plan de hoy: {planned.kcal} kcal en 5 franjas. Vas perfecto para tu déficit suave.
                </T>
                <View style={{ marginTop: 10 }}>
                  <MacroBar prot={eaten.prot} carb={eaten.carb} grasa={eaten.grasa} />
                </View>
              </View>
            </View>

            {/* Trend vs objetivo */}
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14, borderTopWidth: 1, borderColor: t.border, paddingTop: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, height: 34 }}>
                {KCAL_WEEK.slice(0, 5).map((v, i) => {
                  const val = i === 4 ? planned.kcal : v;
                  const over = val > PROFILE.objetivoKcal + 80;
                  return (
                    <View key={i} style={{ alignItems: 'center', gap: 2 }}>
                      <View style={{ width: 9, height: Math.max(6, (val / 2600) * 30), borderRadius: 3, backgroundColor: over ? t.warning : t.success, opacity: i === 4 ? 1 : 0.5 }} />
                    </View>
                  );
                })}
              </View>
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 11.5, color: t.dim, fontWeight: '700' }}>
                  TENDENCIA · media {Math.round(KCAL_WEEK.slice(0, 4).reduce((a, b) => a + b, 0) / 4)} kcal · objetivo {PROFILE.objetivoKcal}
                </T>
                <T style={{ fontSize: 12.5, fontWeight: '800', marginTop: 2, color: kcalAdvice(planned.kcal).tone === 'ok' ? t.success : kcalAdvice(planned.kcal).tone === 'down' ? t.warning : t.water }}>
                  {kcalAdvice(planned.kcal).txt}
                </T>
              </View>
            </View>
          </Card>

          {/* Quick stats */}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
            <Pressable style={{ flex: 1 }} onPress={() => router.push('/water')}>
              <StatPill emoji="💧" value={`${(waterToday / 1000).toFixed(1).replace('.', ',')} L`} label={`de ${(PROFILE.objetivoAgua / 1000).toFixed(1).replace('.', ',')} L`} color={t.water} />
            </Pressable>
            <Pressable style={{ flex: 1 }} onPress={() => router.push('/health')}>
              <StatPill emoji="👣" value={`${(HEALTHKIT.hoy.pasos / 1000).toFixed(1).replace('.', ',')}k`} label="pasos" color={t.sport} />
            </Pressable>
            <Pressable style={{ flex: 1 }} onPress={() => router.push('/stats')}>
              <StatPill emoji="🪑" value={`${HEALTHKIT.hoy.horasSedentario} h`} label="sedentario" color={t.warning} />
            </Pressable>
          </View>
        </View>

        <View style={{ marginTop: 20 }}>
          <WaveDivider color={t.card2} />
          <View style={{ backgroundColor: t.card2, paddingHorizontal: 20, paddingBottom: 20 }}>
            {/* Next meal */}
            <SectionTitle>Ahora toca 🍽️</SectionTitle>
            {nextMeal ? (
              <Card onPress={() => router.push(`/meal/${nextMeal.id}` as never)}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <View style={{ flexDirection: 'row' }}>
                    {nextMeal.items.slice(0, 2).map((it, i) => (
                      <View key={it.foodId} style={{ marginLeft: i === 0 ? 0 : -18 }}>
                        <Sticker id={foodById(it.foodId)?.sticker ?? 'estrella'} size={40} />
                      </View>
                    ))}
                  </View>
                  <View style={{ flex: 1 }}>
                    <T style={{ fontSize: 12.5, color: t.dim, fontWeight: '700' }}>
                      {nextMeal.slot.toUpperCase()} · {SLOT_START[nextMeal.slot]} – {SLOT_END[nextMeal.slot]}
                    </T>
                    <T style={{ fontSize: 17, fontWeight: '800' }}>{nextMeal.titulo}</T>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 3 }}>
                      <T style={{ fontSize: 13, color: t.dim }}>{macrosFor(nextMeal.items).kcal} kcal</T>
                      <TimeChip mins={minsUntil(SLOT_START[nextMeal.slot])} color={t.food} />
                    </View>
                  </View>
                  <T style={{ fontSize: 20, color: t.faint }}>›</T>
                </View>
              </Card>
            ) : (
              <Card><T>¡Día completado! 🎉</T></Card>
            )}

            {/* Gap between meal and workout */}
            {nextMeal && workout && sport && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginVertical: 7, paddingHorizontal: 24 }}>
                <View style={{ flex: 1, height: 1, backgroundColor: t.border }} />
                <T style={{ fontSize: 11.5, color: t.faint, fontWeight: '700' }}>
                  {fmtGap(minsUntil(workout.hora) - minsUntil(SLOT_END[nextMeal.slot]))} entre comida y entreno
                </T>
                <View style={{ flex: 1, height: 1, backgroundColor: t.border }} />
              </View>
            )}

            {/* Workout */}
            {workout && sport && (
              <Card onPress={() => router.push(`/sportdetail/${sport.id}` as never)}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
                  <Sticker id={sport.sticker} size={40} />
                  <View style={{ flex: 1 }}>
                    <T style={{ fontSize: 12.5, color: t.dim, fontWeight: '700' }}>ENTRENO DE HOY · {workout.hora}</T>
                    <T style={{ fontSize: 17, fontWeight: '800' }}>{sport.nombre} · {workout.min} min</T>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 3 }}>
                      <T style={{ fontSize: 13, color: t.dim }}>≈ {Math.round((sport.kcalHora * workout.min) / 60)} kcal</T>
                      <TimeChip mins={minsUntil(workout.hora)} color={t.sport} />
                    </View>
                  </View>
                  <T style={{ fontSize: 20, color: t.faint }}>›</T>
                </View>
              </Card>
            )}

            <PillButton label="📅 Ver el plan de hoy completo" tone="soft" small onPress={() => router.push('/plan?day=4' as never)} style={{ marginTop: 12 }} />
          </View>
          <WaveDivider color={t.card2} flip />
        </View>

        <View style={{ paddingHorizontal: 20 }}>
          {/* Doctor teaser */}
          <Card
            style={{ marginTop: 6, backgroundColor: t.dark ? t.card : '#FFF', borderColor: t.primary + '55', borderWidth: 1.5 }}
            onPress={() => router.push('/doctor')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <T style={{ fontSize: 30 }}>🩺</T>
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 16, fontWeight: '800' }}>
                  Tu doctora IA tiene 5 novedades {premium ? '' : '💎'}
                </T>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 2 }}>
                  Ha detectado un patrón en tus jueves y una mejora para tu Omega-3.
                </T>
              </View>
              <T style={{ fontSize: 20, color: t.faint }}>›</T>
            </View>
          </Card>

          {/* Supplements today */}
          <SectionTitle
            right={
              <Pressable onPress={() => router.push('/supplements')}>
                <T style={{ color: t.primary, fontWeight: '800', fontSize: 14 }}>Ver todos ›</T>
              </Pressable>
            }>
            Suplementos de hoy 💊
          </SectionTitle>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
            {todaySupps.map((s) => (
              <Pressable key={s.id} onPress={() => router.push(`/suppdetail/${s.id}` as never)}>
                <View style={{ alignItems: 'center', backgroundColor: t.card, borderRadius: 20, borderWidth: 1, borderColor: t.border, padding: 12, width: 108 }}>
                  <Sticker id={s.sticker} size={42} />
                  <T style={{ fontSize: 13, fontWeight: '800', marginTop: 8 }}>{s.nombre}</T>
                  <T style={{ fontSize: 11, color: t.dim }}>{s.momento}</T>
                </View>
              </Pressable>
            ))}
          </ScrollView>

          {/* Goals mini */}
          <SectionTitle
            right={
              <Pressable onPress={() => router.push('/goals')}>
                <T style={{ color: t.primary, fontWeight: '800', fontSize: 14 }}>Objetivos ›</T>
              </Pressable>
            }>
            Tus post-its 🎯
          </SectionTitle>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 6 }}>
            {GOALS.map((g, i) => (
              <Pressable key={g.id} onPress={() => router.push('/goals')}>
                <View
                  style={{
                    width: 128, padding: 12, borderRadius: 6, backgroundColor: g.color + (t.dark ? '33' : '2E'),
                    borderWidth: 1.5, borderColor: g.color + '66',
                    transform: [{ rotate: `${(i % 2 === 0 ? -1.5 : 1.8)}deg` }],
                  }}>
                  <T style={{ fontSize: 20 }}>{g.emoji}</T>
                  <T style={{ fontSize: 14, fontWeight: '800', marginTop: 4 }}>{g.texto}</T>
                  <View style={{ height: 6, backgroundColor: t.border, borderRadius: 3, marginTop: 8 }}>
                    <View style={{ width: `${g.progreso * 100}%`, height: 6, backgroundColor: g.color, borderRadius: 3 }} />
                  </View>
                  <T style={{ fontSize: 11, color: t.dim, marginTop: 4 }}>{Math.round(g.progreso * 100)} % · {g.fecha}</T>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </ScreenBG>
  );
}
