// Ficha de alimento — full page per food: sticker slot, macros, why,
// where it appears in your week and the periodicity editor entry.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, MacroBar, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { WEEK_MEALS, DAYS, foodById } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function FoodDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const router = useRouter();
  const food = foodById(id ?? 'pollo') ?? foodById('pollo')!;
  const appearsIn = WEEK_MEALS.filter((m) => m.items.some((i) => i.foodId === food.id));

  return (
    <Screen right={<CornerButton glyph="⋯" onPress={() => router.push(`/editor/${food.id}` as never)} />}>
      <View style={{ alignItems: 'center', marginTop: 6 }}>
        <Sticker id={food.sticker} size={110} />
        <T style={{ fontSize: 28, fontWeight: '900', marginTop: 14, letterSpacing: -0.5 }}>{food.nombre}</T>
        <View style={{ backgroundColor: t.food + '2A', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginTop: 6 }}>
          <T style={{ fontSize: 12.5, fontWeight: '800', color: t.food }}>{food.tipo.toUpperCase()}</T>
        </View>
        <T style={{ fontSize: 14, color: t.dim, textAlign: 'center', marginTop: 10, lineHeight: 20 }}>{food.desc}</T>
      </View>

      <SectionTitle>Por 100 g</SectionTitle>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <T style={{ fontSize: 22, fontWeight: '900' }}>{food.kcal100} kcal</T>
          <T style={{ fontSize: 13, color: food.sal > 1 ? t.danger : t.dim, fontWeight: '700', alignSelf: 'flex-end' }}>
            🧂 {food.sal} g sal {food.sal > 1 ? '· alto' : ''}
          </T>
        </View>
        <MacroBar prot={food.prot} carb={food.carb} grasa={food.grasa} />
      </Card>

      <SectionTitle>En tu semana 📅</SectionTitle>
      {appearsIn.length === 0 && (
        <T style={{ color: t.dim, fontSize: 13.5 }}>No está en tu plan esta semana.</T>
      )}
      {appearsIn.map((m) => (
        <Card key={m.id} style={{ marginBottom: 8, paddingVertical: 12 }} onPress={() => router.push(`/meal/${m.id}` as never)}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <T style={{ fontSize: 13, fontWeight: '900', color: t.primary, width: 44 }}>{DAYS[m.day]}</T>
            <View style={{ flex: 1 }}>
              <T style={{ fontSize: 14.5, fontWeight: '800' }}>{m.titulo}</T>
              <T style={{ fontSize: 12, color: t.dim }}>{m.slot} · {m.items.find((i) => i.foodId === food.id)?.g} g</T>
            </View>
            <T style={{ fontSize: 18, color: t.faint }}>›</T>
          </View>
        </Card>
      ))}

      <PillButton label="🗓️ Editar periodicidad y cantidad" onPress={() => router.push(`/editor/${food.id}` as never)} style={{ marginTop: 16 }} />
      <T style={{ fontSize: 12, color: t.faint, textAlign: 'center', marginTop: 12, lineHeight: 17 }}>
        Ficha analizada una vez por la IA y disponible para todos los usuarios.{'\n'}Pegatina «{food.sticker}» incluida en tu álbum al usarla 7 días.
      </T>
    </Screen>
  );
}
