// Objetivos — post-it board + weight chart with projection vs goal.

import React, { useState } from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';

import { LineChart } from '@/components/charts';
import { Card, Screen, SectionTitle, T } from '@/components/ui';
import { GOALS, WEIGHT_GOAL, WEIGHT_PROJECTION, WEIGHT_SERIES } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function GoalsScreen() {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const [open, setOpen] = useState<string | null>('peso');

  return (
    <Screen title="Objetivos 🎯" subtitle="Escríbelos como post-its. La IA convierte cada uno en un plan.">
      {/* Post-it board */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14 }}>
        {GOALS.map((g, i) => (
          <Pressable key={g.id} onPress={() => setOpen(open === g.id ? null : g.id)} style={{ width: '47%' }}>
            <View
              style={{
                padding: 14, borderRadius: 8, minHeight: 128,
                backgroundColor: g.color + (t.dark ? '3A' : '30'),
                borderWidth: 1.5, borderColor: g.color + '77',
                transform: [{ rotate: `${i % 2 === 0 ? -2 : 2.2}deg` }],
                shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 4 },
                elevation: 3,
              }}>
              <T style={{ fontSize: 26 }}>{g.emoji}</T>
              <T style={{ fontSize: 16.5, fontWeight: '900', marginTop: 4 }}>{g.texto}</T>
              <View style={{ height: 7, backgroundColor: '#00000015', borderRadius: 4, marginTop: 10 }}>
                <View style={{ width: `${g.progreso * 100}%`, height: 7, backgroundColor: g.color, borderRadius: 4 }} />
              </View>
              <T style={{ fontSize: 11.5, color: t.dim, marginTop: 5, fontWeight: '700' }}>
                {Math.round(g.progreso * 100)} % · {g.fecha}
              </T>
            </View>
            {open === g.id && (
              <View style={{ backgroundColor: t.card, borderRadius: 14, padding: 12, marginTop: 8, borderWidth: 1, borderColor: t.border }}>
                <T style={{ fontSize: 12.5, lineHeight: 18 }}>{g.detalle}</T>
              </View>
            )}
          </Pressable>
        ))}

        {/* Add new post-it */}
        <Pressable style={{ width: '47%' }}>
          <View
            style={{
              padding: 14, borderRadius: 8, minHeight: 128, alignItems: 'center', justifyContent: 'center',
              borderWidth: 2, borderColor: t.faint, borderStyle: 'dashed',
              transform: [{ rotate: '1.5deg' }],
            }}>
            <T style={{ fontSize: 30, color: t.faint }}>＋</T>
            <T style={{ fontSize: 13, color: t.dim, fontWeight: '700', textAlign: 'center', marginTop: 4 }}>
              Escribe lo que quieras:{'\n'}«ser triatleta», «estar fuerte»…
            </T>
          </View>
        </Pressable>
      </View>

      {/* Weight chart */}
      <SectionTitle>⚖️ Bajada de peso: ¿lo estás consiguiendo?</SectionTitle>
      <Card>
        <LineChart
          series={WEIGHT_SERIES}
          projection={WEIGHT_PROJECTION}
          goal={WEIGHT_GOAL}
          width={width - 76}
          height={170}
          unit=" kg"
        />
        <View style={{ flexDirection: 'row', gap: 14, marginTop: 10, flexWrap: 'wrap' }}>
          <T style={{ fontSize: 12, color: t.dim }}>━ real (12 sem.)</T>
          <T style={{ fontSize: 12, color: t.accent }}>┅ proyección IA</T>
          <T style={{ fontSize: 12, color: t.success }}>┅ meta 78 kg</T>
        </View>
        <View style={{ backgroundColor: t.success + '1E', borderRadius: 14, padding: 12, marginTop: 12 }}>
          <T style={{ fontSize: 13.5, fontWeight: '800', color: t.success }}>✓ Vas por delante del plan</T>
          <T style={{ fontSize: 12.5, color: t.dim, marginTop: 3, lineHeight: 18 }}>
            −2,7 kg en 12 semanas, sin efecto rebote. Si mantienes este ritmo llegarás a 78 kg a mediados de octubre, 3 semanas antes de tu meta.
          </T>
        </View>
      </Card>

      <Card style={{ marginTop: 12 }}>
        <T style={{ fontSize: 14, fontWeight: '800' }}>🔮 ¿Y si vivieras como en tu «mejor semana»?</T>
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 4, lineHeight: 18 }}>
          La IA puede comparar tu vida actual con semanas pasadas (p. ej. marzo, cuando entrenabas 4 días): con esa rutina llegarías a 78 kg el 12 de septiembre. Disponible con datos históricos de Apple Salud. 💎
        </T>
      </Card>
    </Screen>
  );
}
