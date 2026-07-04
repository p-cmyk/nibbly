// Ficha de suplemento — dosage, schedule, evidence note and editor entry.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, suppById } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function SuppDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const router = useRouter();
  const supp = suppById(id ?? 'omega3') ?? suppById('omega3')!;

  return (
    <Screen right={<CornerButton glyph="⋯" onPress={() => router.push(`/editor/${supp.id}` as never)} />}>
      <View style={{ alignItems: 'center', marginTop: 6 }}>
        <Sticker id={supp.sticker} size={110} />
        <T style={{ fontSize: 28, fontWeight: '900', marginTop: 14 }}>{supp.nombre}</T>
        <View style={{ backgroundColor: supp.color + '33', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 5, marginTop: 8 }}>
          <T style={{ fontSize: 13.5, fontWeight: '800' }}>{supp.dosis} · {supp.momento}</T>
        </View>
      </View>

      <SectionTitle>¿Por qué lo tomas? 🤔</SectionTitle>
      <Card style={{ backgroundColor: supp.color + (t.dark ? '22' : '18'), borderColor: supp.color + '55' }}>
        <T style={{ fontSize: 14.5, lineHeight: 21 }}>{supp.porQue}</T>
      </Card>

      <SectionTitle>Periodicidad</SectionTitle>
      <Card>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          {DAYS.map((d, i) => (
            <View
              key={d}
              style={{
                flex: 1, paddingVertical: 12, borderRadius: 12, alignItems: 'center',
                backgroundColor: supp.dias[i] ? supp.color + (t.dark ? '55' : '44') : t.card2,
              }}>
              <T style={{ fontSize: 11.5, fontWeight: '800', color: supp.dias[i] ? t.text : t.faint }}>{d}</T>
              <T style={{ fontSize: 13 }}>{supp.dias[i] ? '✓' : '·'}</T>
            </View>
          ))}
        </View>
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 10 }}>
          {supp.dias.filter(Boolean).length} días a la semana · {supp.momento.toLowerCase()}
        </T>
      </Card>

      <Card style={{ marginTop: 12 }}>
        <T style={{ fontSize: 13.5, fontWeight: '800' }}>📈 Adherencia último mes: 92 %</T>
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 4, lineHeight: 18 }}>
          Solo fallaste 2 tomas (fines de semana fuera de casa). La doctora IA sugiere vincular la toma al café de la mañana.
        </T>
      </Card>

      <PillButton label="🗓️ Editar toma semanal" onPress={() => router.push(`/editor/${supp.id}` as never)} style={{ marginTop: 16 }} />
    </Screen>
  );
}
