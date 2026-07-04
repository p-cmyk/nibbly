// Plan semanal — time-band based meal planning (franjas, not fixed hours),
// with per-day calories, macros, water and workout strip.

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { Sticker } from '@/components/Sticker';
import { Card, MacroBar, SectionTitle, T, Title } from '@/components/ui';
import {
  DAYS, PROFILE, SLOTS, TODAY_INDEX, WATER_WEEK, WEEK_WORKOUTS,
  dayMacros, foodById, macrosFor, mealsOfDay, sportById,
} from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function PlanScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [day, setDay] = useState(TODAY_INDEX);

  const meals = mealsOfDay(day);
  const totals = dayMacros(day);
  const workout = WEEK_WORKOUTS.find((w) => w.day === day);
  const sport = workout ? sportById(workout.sportId) : undefined;
  const overBudget = totals.kcal > PROFILE.objetivoKcal;

  return (
    <ScreenBG>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingTop: insets.top + 14, paddingHorizontal: 20 }}>
          <Title>Plan semanal 📅</Title>
          <T style={{ color: t.dim, fontSize: 14, marginTop: 3 }}>
            Comidas por franjas de tiempo, no horas rígidas. Tu vida manda.
          </T>
        </View>

        {/* Day selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8, marginTop: 16 }}>
          {DAYS.map((d, i) => {
            const active = day === i;
            const isToday = i === TODAY_INDEX;
            return (
              <Pressable
                key={d}
                onPress={() => setDay(i)}
                style={{
                  width: 52, paddingVertical: 10, borderRadius: 18, alignItems: 'center',
                  backgroundColor: active ? t.primary : t.card,
                  borderWidth: 1.5, borderColor: active ? t.primary : isToday ? t.primary + '88' : t.border,
                }}>
                <T style={{ fontSize: 13, fontWeight: '800', color: active ? t.onPrimary : t.text }}>{d}</T>
                <T style={{ fontSize: 10.5, color: active ? t.onPrimary : t.dim }}>{isToday ? 'hoy' : `${dayMacros(i).kcal}`}</T>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={{ paddingHorizontal: 20 }}>
          {/* Day summary */}
          <Card style={{ marginTop: 14 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <T style={{ fontSize: 17, fontWeight: '800' }}>
                {totals.kcal} kcal planificadas
              </T>
              <T style={{ fontSize: 13, fontWeight: '800', color: overBudget ? t.danger : t.success }}>
                {overBudget ? `+${totals.kcal - PROFILE.objetivoKcal} sobre` : `${PROFILE.objetivoKcal - totals.kcal} de margen`}
              </T>
            </View>
            <View style={{ marginTop: 10 }}>
              <MacroBar prot={totals.prot} carb={totals.carb} grasa={totals.grasa} />
            </View>
            <T style={{ fontSize: 12, color: t.dim, marginTop: 8 }}>
              🧂 Sal: {totals.sal} g (máx. recomendado 5 g) · Objetivo diario: {PROFILE.objetivoKcal} kcal
            </T>
          </Card>

          {/* Water + workout strip */}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
            <Card style={{ flex: 1, paddingVertical: 12 }} onPress={() => router.push('/water')}>
              <T style={{ fontSize: 13, color: t.dim, fontWeight: '700' }}>💧 Agua</T>
              <T style={{ fontSize: 16, fontWeight: '800', marginTop: 2 }}>
                {(WATER_WEEK[day] / 1000).toFixed(1).replace('.', ',')} / {(PROFILE.objetivoAgua / 1000).toFixed(1).replace('.', ',')} L
              </T>
            </Card>
            <Card style={{ flex: 1, paddingVertical: 12 }} onPress={() => sport && router.push(`/sportdetail/${sport.id}` as never)}>
              <T style={{ fontSize: 13, color: t.dim, fontWeight: '700' }}>🏃 Deporte</T>
              <T style={{ fontSize: 16, fontWeight: '800', marginTop: 2 }}>
                {sport ? `${sport.nombre} · ${workout!.min}'` : 'Descanso 😌'}
              </T>
            </Card>
          </View>

          {/* Meal slots */}
          <SectionTitle>Franjas del día</SectionTitle>
          {SLOTS.map((slot) => {
            const meal = meals.find((m) => m.slot === slot.id);
            if (!meal) return null;
            const mm = macrosFor(meal.items);
            return (
              <Card key={slot.id} style={{ marginBottom: 10 }} onPress={() => router.push(`/meal/${meal.id}` as never)}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ width: 46, alignItems: 'center' }}>
                    <T style={{ fontSize: 22 }}>{slot.icon}</T>
                    {meal.hecho && <T style={{ fontSize: 11, color: t.success, fontWeight: '900' }}>✓</T>}
                  </View>
                  <View style={{ flex: 1, marginLeft: 6 }}>
                    <T style={{ fontSize: 11.5, color: t.dim, fontWeight: '800', letterSpacing: 0.4 }}>
                      {slot.nombre.toUpperCase()} · {slot.franja}
                    </T>
                    <T style={{ fontSize: 16.5, fontWeight: '800', marginTop: 1 }}>{meal.titulo}</T>
                    <T style={{ fontSize: 12.5, color: t.dim, marginTop: 1 }}>
                      {mm.kcal} kcal · P{mm.prot} C{mm.carb} G{mm.grasa}
                    </T>
                  </View>
                  <View style={{ flexDirection: 'row', marginLeft: 6 }}>
                    {meal.items.slice(0, 3).map((it, i) => (
                      <View key={it.foodId} style={{ marginLeft: i === 0 ? 0 : -16 }}>
                        <Sticker id={foodById(it.foodId)?.sticker ?? 'estrella'} size={30} />
                      </View>
                    ))}
                  </View>
                </View>
              </Card>
            );
          })}

          <T style={{ fontSize: 12.5, color: t.faint, textAlign: 'center', marginTop: 8, lineHeight: 18 }}>
            La IA ajusta las franjas según tu agenda y tus datos de sueño.{'\n'}Toca cualquier comida para ver macros y editarla.
          </T>
        </View>
      </ScrollView>
    </ScreenBG>
  );
}
