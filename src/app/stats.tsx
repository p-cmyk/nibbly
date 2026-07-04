// Estadísticas — weekly view of sedentary hours, sport minutes and liquids.

import React from 'react';
import { View, useWindowDimensions } from 'react-native';

import { WeekBars } from '@/components/charts';
import { Card, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, SEDENTARY_WEEK, SPORT_WEEK, WATER_WEEK } from '@/data/mock';
import { useApp, useTheme } from '@/state/AppContext';

export default function StatsScreen() {
  const t = useTheme();
  const { width } = useWindowDimensions();
  const { waterToday } = useApp();
  const water = [...WATER_WEEK];
  water[4] = waterToday;

  return (
    <Screen title="Tu semana 📊" subtitle="Sedentarismo, movimiento y líquidos, en un vistazo.">
      <SectionTitle>🪑 Horas sedentarias</SectionTitle>
      <Card>
        <WeekBars values={SEDENTARY_WEEK} labels={DAYS} color={t.warning} target={8} format={(v) => `${v} h`} />
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 10, lineHeight: 18 }}>
          Media 9,0 h/día (objetivo &lt; 8 h). El jueves es tu pico: 10,5 h. La doctora IA te ha propuesto 3 pausas de paseo ese día.
        </T>
      </Card>

      <SectionTitle>🏃 Minutos de deporte</SectionTitle>
      <Card>
        <WeekBars values={SPORT_WEEK} labels={DAYS} color={t.sport} target={30} format={(v) => `${v}'`} />
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 10, lineHeight: 18 }}>
          75 min esta semana + 165 planificados (hoy fuerza, mañana bici). Objetivo OMS: 150 min/semana → lo superas si cumples. 💪
        </T>
      </Card>

      <SectionTitle>💧 Líquidos</SectionTitle>
      <Card>
        <WeekBars values={water} labels={DAYS} color={t.water} target={2500} format={(v) => `${(v / 1000).toFixed(1).replace('.', ',')} L`} />
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 10, lineHeight: 18 }}>
          2 de 5 días en objetivo. Tu patrón: bebes bien en el trabajo, poco el fin de semana.
        </T>
      </Card>

      <SectionTitle>🔍 Lectura holística</SectionTitle>
      <Card style={{ backgroundColor: t.primary + (t.dark ? '22' : '12'), borderColor: t.primary + '44' }}>
        <T style={{ fontSize: 13.5, lineHeight: 20 }}>
          Tus tres métricas cuentan una historia: <T style={{ fontWeight: '900' }}>los días de más sillón son también los de menos agua</T>. No es casualidad: sin pausas no hay tragos. Solución única: la pausa-paseo con bidón. Dos pájaros, un post-it. 🐦🐦
        </T>
      </Card>
    </Screen>
  );
}
