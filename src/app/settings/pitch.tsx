// Pitch deck — investor presentation, swipeable full-page slides.

import React, { useState } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { BrandLogo } from '@/components/BrandLogo';
import { CornerButton, T } from '@/components/ui';
import { useRouter } from 'expo-router';
import { useBrand, useTheme } from '@/state/AppContext';

type Slide = { kicker: string; title: string; lines: string[]; foot?: string };

export default function PitchDeck() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);

  const slides: Slide[] = [
    { kicker: 'EL PROBLEMA', title: 'Cuidarse es un segundo trabajo', lines: ['El 80 % abandona las apps de nutrición en 2 semanas: registrar comida a mano agota.', 'Los wearables miden todo… pero nadie te dice qué hacer con tanto dato.', 'Los nutricionistas humanos: 60-120 €/sesión, sin contexto diario.'] },
    { kicker: 'LA SOLUCIÓN', title: `${brand.name}: tu salud, con IA de verdad`, lines: ['Registro sin fricción: foto/vídeo → la IA calcula alimentos y macros.', 'Doctora IA que analiza TODO (dieta, sueño, deporte, hidratación) y propone cambios accionables.', 'Gamificación real: pegatinas coleccionables que convierten hábitos en juego.'] },
    { kicker: 'PRODUCTO', title: 'App-first. iPhone-first. IA-first.', lines: ['Plan semanal por franjas que se adapta a tu vida (no al revés).', 'Integración profunda con Apple Salud: datos en tiempo real e histórico.', '4 identidades visuales + 7 temas: diseño de nivel Apple Design Award.'] },
    { kicker: 'MERCADO', title: '€4.4B y creciendo', lines: ['Salud digital en Europa: €4.4B (2025), CAGR 18 %.', 'Target inicial: 25-45 años, usuarios de wearables, España + LATAM.', 'Competencia (MyFitnessPal, Yazio) sin IA conversacional profunda ni gamificación moderna.'] },
    { kicker: 'MODELO', title: 'Freemium honesto', lines: ['Gratis: plan automático + registro + pegatinas (crecimiento viral).', `${brand.name}+ 6,99 €/mes: doctora IA, foto-registro, voz en tiempo real.`, 'Coste IA optimizado: análisis de alimentos se hace UNA vez y sirve a todos.'] },
    { kicker: 'TRACCIÓN (PLAN)', title: 'De 0 a ronda seed', lines: ['T1: beta TestFlight con 500 usuarios obsesionados con salud.', 'T2: lanzamiento App Store España · objetivo 25k descargas.', 'T3: 5 % conversión a Plus · €8k MRR · métricas para seed.'] },
    { kicker: 'LA RONDA', title: 'Pre-seed: 750 000 €', lines: ['18 meses de pista: 2 ingenieros + 1 diseñador + fundador.', '40 % producto · 30 % coste IA e infra · 30 % crecimiento.', 'Objetivo: la mayor seed europea de salud-IA en 2027.'] },
    { kicker: 'GRACIAS', title: 'Únete al mordisquito 🍑', lines: ['La salud es el próximo mercado que la IA reinventa por completo.', `${brand.name} será la app que la gente ame usar cada día.`, 'hola@' + brand.name.toLowerCase() + '.app'], foot: 'Presentación generada dentro de la propia app — eso también es producto.' },
  ];

  return (
    <ScreenBG>
      <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <CornerButton glyph="‹" onPress={() => (router.canGoBack() ? router.back() : router.replace('/settings' as never))} />
        <BrandLogo size={26} />
        <View style={{ width: 44 }} />
      </View>

      <FlatList
        data={slides}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(s) => s.kicker}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item, index }) => (
          <View style={{ width, padding: 30, justifyContent: 'center' }}>
            <T style={{ fontSize: 13, fontWeight: '900', color: t.primary, letterSpacing: 1.5 }}>{item.kicker}</T>
            <T style={{ fontSize: 32, fontWeight: '900', letterSpacing: -0.8, marginTop: 8, lineHeight: 38 }}>{item.title}</T>
            <View style={{ marginTop: 22, gap: 14 }}>
              {item.lines.map((l) => (
                <View key={l} style={{ flexDirection: 'row', gap: 10 }}>
                  <T style={{ color: t.accent, fontWeight: '900', fontSize: 16 }}>●</T>
                  <T style={{ flex: 1, fontSize: 16, lineHeight: 23 }}>{l}</T>
                </View>
              ))}
            </View>
            {item.foot && <T style={{ fontSize: 12, color: t.faint, marginTop: 26, fontStyle: 'italic' }}>{item.foot}</T>}
            <T style={{ position: 'absolute', bottom: 18, right: 26, fontSize: 12, color: t.faint }}>{index + 1} / {slides.length}</T>
          </View>
        )}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, paddingBottom: insets.bottom + 18 }}>
        {slides.map((_, i) => (
          <View key={i} style={{ width: page === i ? 20 : 7, height: 7, borderRadius: 4, backgroundColor: page === i ? t.primary : t.border }} />
        ))}
      </View>
    </ScreenBG>
  );
}
