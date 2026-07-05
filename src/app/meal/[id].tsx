// Ficha de comida — one meal slot: why, items with grams, totals and macros.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, Chip, CornerButton, MacroBar, PillButton, ProgressRing, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, PROFILE, SLOTS, foodById, macrosFor, mealById, type MealItem } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

// Simple cooking hints per food, composed into 2 recipe options.
const HINTS: Record<string, [string, string]> = {
  pollo: ['Salpimienta la pechuga y plancha 5-6 min por cara', 'Pechuga al horno 18 min a 200° (o airfryer 12 min)'],
  salmon: ['Salmón a la plancha 4 min por cara, piel abajo primero', 'Salmón al horno 12 min a 190° con limón'],
  huevo: ['Tortilla francesa: bate, cuaja 2-3 min a fuego medio', 'Huevos cocidos 10 min, enfría en agua'],
  arroz: ['Vasito de arroz integral: 2 min al microondas', 'Cuece el arroz integral 35 min y escurre'],
  pan: ['Tuesta el pan 2 min', 'Pan tal cual, sin tostar'],
  avena: ['Avena + leche caliente, reposa 3 min', 'Overnight oats: avena + yogur, nevera desde la noche'],
  brocoli: ['Brócoli al microondas 4 min con tapa y un chorrito de aceite', 'Brócoli al vapor 6 min, sal y pimentón'],
  zanahoria: ['Zanahoria cruda en bastones', 'Zanahoria asada 20 min a 200°'],
  aguacate: ['Aguacate en láminas con sal y limón', 'Aguacate machacado sobre el pan'],
  manzana: ['Manzana lavada, tal cual', 'Manzana en gajos con canela'],
  platano: ['Plátano pelado, listo', 'Plátano en rodajas sobre la avena'],
  fresas: ['Fresas lavadas y cortadas', 'Fresas maceradas 10 min con zumo de naranja'],
  yogur: ['Sirve el yogur frío', 'Yogur batido con la fruta'],
  queso: ['Corta 30 g de queso', 'Queso en lascas sobre el plato'],
  cafe: ['Café solo o con bebida vegetal', 'Café con hielo'],
};

/** Little plate illustration composed from the meal's stickers. */
function Plate({ items, size = 120 }: { items: MealItem[]; size?: number }) {
  const pos = [
    { top: size * 0.16, left: size * 0.34 },
    { top: size * 0.42, left: size * 0.12 },
    { top: size * 0.42, left: size * 0.55 },
    { top: size * 0.6, left: size * 0.34 },
  ];
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#FFFFFF', borderWidth: 3, borderColor: '#E8DCD2', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 8, shadowOffset: { width: 0, height: 4 }, elevation: 3 }}>
      <View style={{ position: 'absolute', width: size * 0.72, height: size * 0.72, borderRadius: size * 0.36, borderWidth: 1.5, borderColor: '#F0E6DC' }} />
      {items.slice(0, 4).map((it, i) => (
        <View key={it.foodId} style={{ position: 'absolute', ...pos[i] }}>
          <Sticker id={foodById(it.foodId)?.sticker ?? 'estrella'} size={size * 0.26} plate={false} />
        </View>
      ))}
    </View>
  );
}

export default function MealDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const router = useRouter();
  const meal = mealById(id ?? '4-almuerzo') ?? mealById('4-almuerzo')!;
  const slot = SLOTS.find((s) => s.id === meal.slot)!;
  const mm = macrosFor(meal.items);
  const [done, setDone] = useState(meal.hecho);
  const [macroDetail, setMacroDetail] = useState(false);
  const [receta, setReceta] = useState<0 | 1>(0);

  return (
    <Screen
      title={meal.titulo}
      subtitle={`${DAYS[meal.day]} · ${slot.nombre} · franja ${slot.franja}`}
      right={<CornerButton glyph="⋯" onPress={() => router.push(`/editor/${meal.id}` as never)} />}>

      {/* Plate illustration */}
      <View style={{ alignItems: 'center', marginTop: 12 }}>
        <Plate items={meal.items} />
      </View>

      {/* Why */}
      <Card style={{ marginTop: 14, backgroundColor: t.primary + (t.dark ? '22' : '14'), borderColor: t.primary + '44' }}>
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
        <Pressable onPress={() => setMacroDetail(!macroDetail)}>
          <T style={{ fontSize: 13, fontWeight: '800', color: t.primary, textAlign: 'center', marginTop: 12 }}>
            {macroDetail ? '▲ Ocultar detalle de macros' : '▼ Ver detalle de macros por alimento'}
          </T>
        </Pressable>
        {macroDetail && (
          <View style={{ marginTop: 10, backgroundColor: t.card2, borderRadius: 14, padding: 12 }}>
            <View style={{ flexDirection: 'row', marginBottom: 6 }}>
              <T style={{ flex: 2.2, fontSize: 11, color: t.faint, fontWeight: '800' }}>ALIMENTO</T>
              {['KCAL', 'PROT', 'CARB', 'GRASA', 'SAL'].map((h) => (
                <T key={h} style={{ flex: 1, fontSize: 11, color: t.faint, fontWeight: '800', textAlign: 'right' }}>{h}</T>
              ))}
            </View>
            {meal.items.map((it) => {
              const f = foodById(it.foodId)!;
              const k = it.g / 100;
              return (
                <View key={it.foodId} style={{ flexDirection: 'row', paddingVertical: 4, borderTopWidth: 1, borderColor: t.border }}>
                  <T style={{ flex: 2.2, fontSize: 12, fontWeight: '700' }} numberOfLines={1}>{f.nombre} · {it.g} g</T>
                  <T style={{ flex: 1, fontSize: 12, textAlign: 'right' }}>{Math.round(f.kcal100 * k)}</T>
                  <T style={{ flex: 1, fontSize: 12, textAlign: 'right', color: t.sport }}>{Math.round(f.prot * k)} g</T>
                  <T style={{ flex: 1, fontSize: 12, textAlign: 'right', color: t.food }}>{Math.round(f.carb * k)} g</T>
                  <T style={{ flex: 1, fontSize: 12, textAlign: 'right', color: t.supp }}>{Math.round(f.grasa * k)} g</T>
                  <T style={{ flex: 1, fontSize: 12, textAlign: 'right', color: t.dim }}>{(f.sal * k).toFixed(1)}</T>
                </View>
              );
            })}
          </View>
        )}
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

      {/* Recipe */}
      <SectionTitle>Receta 👩‍🍳</SectionTitle>
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        <Chip label={`⚡ Rápida · ~${8 + meal.items.length * 3} min`} active={receta === 0} onPress={() => setReceta(0)} />
        <Chip label={`🔥 Horno/airfryer · ~${15 + meal.items.length * 4} min`} active={receta === 1} onPress={() => setReceta(1)} />
      </View>
      <Card>
        {meal.items.map((it, i) => {
          const f = foodById(it.foodId)!;
          const hint = HINTS[f.id]?.[receta] ?? `Añade ${f.nombre.toLowerCase()} (${it.g} g)`;
          return (
            <View key={it.foodId} style={{ flexDirection: 'row', gap: 10, paddingVertical: 7, borderTopWidth: i === 0 ? 0 : 1, borderColor: t.border }}>
              <View style={{ width: 22, height: 22, borderRadius: 11, backgroundColor: t.primary + '22', alignItems: 'center', justifyContent: 'center' }}>
                <T style={{ fontSize: 11.5, fontWeight: '900', color: t.primary }}>{i + 1}</T>
              </View>
              <T style={{ flex: 1, fontSize: 13.5, lineHeight: 19 }}>{hint} <T style={{ color: t.faint, fontSize: 12 }}>({it.g} g)</T></T>
            </View>
          );
        })}
        <T style={{ fontSize: 12, color: t.faint, marginTop: 8 }}>
          Emplatado: proteína + verdura ocupan medio plato; el carbohidrato, un cuarto. 🍽️
        </T>
      </Card>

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
