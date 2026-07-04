// Suplementos — weekly supplement plan with per-day dots and the why.

import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, SUPPLEMENTS, TODAY_INDEX } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function SupplementsScreen() {
  const t = useTheme();
  const router = useRouter();

  return (
    <Screen title="Suplementos 💊" subtitle="Qué tomas, cuándo y —lo más importante— por qué.">
      <SectionTitle>Tu pauta semanal</SectionTitle>
      {SUPPLEMENTS.map((s) => (
        <Card key={s.id} style={{ marginBottom: 10 }} onPress={() => router.push(`/suppdetail/${s.id}` as never)}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Sticker id={s.sticker} size={44} />
            <View style={{ flex: 1 }}>
              <T style={{ fontSize: 16.5, fontWeight: '800' }}>{s.nombre}</T>
              <T style={{ fontSize: 12.5, color: t.dim, marginTop: 1 }}>{s.dosis} · {s.momento}</T>
            </View>
            <T style={{ fontSize: 20, color: t.faint }}>›</T>
          </View>
          <View style={{ flexDirection: 'row', gap: 6, marginTop: 12 }}>
            {DAYS.map((d, i) => (
              <View
                key={d}
                style={{
                  flex: 1, paddingVertical: 6, borderRadius: 10, alignItems: 'center',
                  backgroundColor: s.dias[i] ? s.color + (t.dark ? '44' : '33') : t.card2,
                  borderWidth: i === TODAY_INDEX ? 1.5 : 0, borderColor: t.primary,
                }}>
                <T style={{ fontSize: 10.5, fontWeight: '800', color: s.dias[i] ? t.text : t.faint }}>{d}</T>
              </View>
            ))}
          </View>
          <T style={{ fontSize: 12, color: t.dim, marginTop: 10, lineHeight: 17 }} numberOfLines={2}>
            💡 {s.porQue}
          </T>
        </Card>
      ))}

      <PillButton label="＋ Añadir suplemento" tone="soft" onPress={() => router.push('/editor/nuevo' as never)} style={{ marginTop: 6 }} />
      <T style={{ fontSize: 12.5, color: t.faint, textAlign: 'center', marginTop: 14, lineHeight: 18 }}>
        Añade cualquier suplemento: la IA lo analiza, crea su ficha con pegatina{'\n'}y comprueba interacciones con tu medicación.
      </T>
    </Screen>
  );
}
