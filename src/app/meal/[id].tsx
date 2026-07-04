// Ficha de comida — one meal slot: why, items with grams, totals and macros.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, MacroBar, PillButton, ProgressRing, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, PROFILE, SLOTS, foodById, macrosFor, mealById } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function MealDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const router = useRouter();
  const meal = mealById(id ?? '4-almuerzo') ?? mealById('4-almuerzo')!;
  const slot = SLOTS.find((s) => s.id === meal.slot)!;
  const mm = macrosFor(meal.items);
  const [done, setDone] = useState(meal.hecho);

  return (
    <Screen
      title={meal.titulo}
      subtitle={`${DAYS[meal.day]} · ${slot.nombre} · franja ${slot.franja}`}
      right={<CornerButton glyph="⋯" onPress={() => router.push(`/editor/${meal.id}` as never)} />}>

      {/* Why */}
      <Card style={{ marginTop: 10, backgroundColor: t.primary + (t.dark ? '22' : '14'), borderColor: t.primary + '44' }}>
        <T style={{ fontSize: 13.5, fontWeight: '800', color: t.primary }}>¿POR QUÉ ESTA COMIDA? 🤔</T>
        <T style={{ fontSize: 14, marginTop: 5, lineHeight: 20 }}>{meal.porQue}</T>
      </Card>

      {/* Totals */}
      <Card style={{ marginTop: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <ProgressRing
            progress={mm.kcal / PROFILE.objetivoKcal}
            size={92}
            stroke={11}
            color={t.food}
            center={
              <View style={{ alignItems: 'center' }}>
                <T style={{ fontSize: 19, fontWeight: '900' }}>{mm.kcal}</T>
                <T style={{ fontSize: 10, color: t.dim }}>kcal</T>
              </View>
            }
          />
          <View style={{ flex: 1 }}>
            <T style={{ fontSize: 13, color: t.dim, marginBottom: 8 }}>
              {Math.round((mm.kcal / PROFILE.objetivoKcal) * 100)} % de tu día · 🧂 {mm.sal} g sal
            </T>
            <MacroBar prot={mm.prot} carb={mm.carb} grasa={mm.grasa} />
          </View>
        </View>
      </Card>

      {/* Items */}
      <SectionTitle>Qué lleva 🧺</SectionTitle>
      {meal.items.map((it) => {
        const f = foodById(it.foodId)!;
        const k = Math.round((f.kcal100 * it.g) / 100);
        return (
          <Card key={it.foodId} style={{ marginBottom: 8, paddingVertical: 10 }} onPress={() => router.push(`/food/${f.id}` as never)}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Sticker id={f.sticker} size={36} />
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 15.5, fontWeight: '800' }}>{f.nombre}</T>
                <T style={{ fontSize: 12.5, color: t.dim }}>{it.g} g · {k} kcal</T>
              </View>
              <T style={{ fontSize: 18, color: t.faint }}>›</T>
            </View>
          </Card>
        );
      })}

      <PillButton
        label={done ? '✓ Comida registrada' : 'Marcar como comida 🍽️'}
        tone={done ? 'soft' : 'primary'}
        onPress={() => setDone(!done)}
        style={{ marginTop: 14 }}
      />
      <Pressable onPress={() => router.push(`/editor/${meal.id}` as never)}>
        <T style={{ textAlign: 'center', color: t.primary, fontWeight: '800', fontSize: 14, marginTop: 14 }}>
          🗓️ Cambiar franja, raciones o periodicidad
        </T>
      </Pressable>
    </Screen>
  );
}
