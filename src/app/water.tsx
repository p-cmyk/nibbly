// Agua — draggable water tank (Apple Watch style) + quick add + weekly view.

import React from 'react';
import { View, useWindowDimensions } from 'react-native';

import { WeekBars } from '@/components/charts';
import { Card, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { WaterTank } from '@/components/WaterTank';
import { DAYS, PROFILE, WATER_WEEK } from '@/data/mock';
import { useApp, useTheme } from '@/state/AppContext';

export default function WaterScreen() {
  const t = useTheme();
  const { waterToday, setWaterToday, addWater } = useApp();
  const { width } = useWindowDimensions();

  const week = [...WATER_WEEK];
  week[4] = waterToday; // hoy en vivo

  return (
    <Screen title="Agua 💧" subtitle="Arrastra el nivel con el dedo, como en el Apple Watch.">
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        <View style={{ flex: 1, backgroundColor: t.water + '22', borderRadius: 14, padding: 10, alignItems: 'center' }}>
          <T style={{ fontSize: 11.5, color: t.dim, fontWeight: '700' }}>OBJETIVO HOY</T>
          <T style={{ fontSize: 16, fontWeight: '900' }}>{(PROFILE.objetivoAgua / 1000).toFixed(1).replace('.', ',')} L</T>
        </View>
        <View style={{ flex: 1, backgroundColor: waterToday >= PROFILE.objetivoAgua ? t.success + '22' : t.card, borderRadius: 14, padding: 10, alignItems: 'center', borderWidth: 1, borderColor: t.border }}>
          <T style={{ fontSize: 11.5, color: t.dim, fontWeight: '700' }}>{waterToday >= PROFILE.objetivoAgua ? 'COMPLETADO' : 'TE FALTAN'}</T>
          <T style={{ fontSize: 16, fontWeight: '900', color: waterToday >= PROFILE.objetivoAgua ? t.success : t.water }}>
            {waterToday >= PROFILE.objetivoAgua ? '✓ ¡hecho!' : `${((PROFILE.objetivoAgua - waterToday) / 1000).toFixed(2).replace('.', ',')} L`}
          </T>
        </View>
      </View>
      <View style={{ marginTop: 12 }}>
        <WaterTank ml={waterToday} target={PROFILE.objetivoAgua} onChange={setWaterToday} width={width - 40} height={320} />
      </View>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
        <PillButton label="🥛 +250" tone="soft" small onPress={() => addWater(250)} style={{ flex: 1 }} />
        <PillButton label="🥫 +330" tone="soft" small onPress={() => addWater(330)} style={{ flex: 1 }} />
        <PillButton label="🍶 +500" tone="soft" small onPress={() => addWater(500)} style={{ flex: 1 }} />
        <PillButton label="↺" tone="outline" small onPress={() => setWaterToday(0)} />
      </View>

      <SectionTitle>Tu semana</SectionTitle>
      <Card>
        <WeekBars
          values={week}
          labels={DAYS}
          color={t.water}
          target={PROFILE.objetivoAgua}
          selected={4}
          format={(v) => `${(v / 1000).toFixed(1).replace('.', ',')} L`}
        />
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 10, lineHeight: 18 }}>
          Media: 1,9 L/día · Objetivo: {(PROFILE.objetivoAgua / 1000).toFixed(1).replace('.', ',')} L. Los días de entreno te quedas corto justo cuando más lo necesitas.
        </T>
      </Card>

      <Card style={{ marginTop: 12, backgroundColor: t.water + (t.dark ? '22' : '18'), borderColor: t.water + '55' }}>
        <T style={{ fontSize: 14.5, fontWeight: '800' }}>💡 Idea de tu coach</T>
        <T style={{ fontSize: 13, color: t.dim, marginTop: 4, lineHeight: 19 }}>
          Mañana tienes bici a las 09:00: deja el bidón lleno esta noche y bebe 500 ml al despertar. Te avisaré con el widget.
        </T>
      </Card>
    </Screen>
  );
}
