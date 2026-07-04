// Onboarding — 4 swipeable pages: welcome, health connect, goal, stickers.

import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { FlatList, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { Sticker } from '@/components/Sticker';
import { PillButton, T } from '@/components/ui';
import { useBrand, useTheme } from '@/state/AppContext';

export default function Onboarding() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [page, setPage] = useState(0);
  const ref = useRef<FlatList>(null);

  const pages = [
    { sticker: brand.mascot, title: `¡Hola! Soy ${brand.name} 👋`, text: `${brand.tagline}. Voy a ayudarte a comer mejor, moverte más y beber suficiente agua — sin agobios y con pegatinas.` },
    { sticker: 'corazon', title: 'Conecta Apple Salud ❤️', text: 'Leo tus pasos, pulso, sueño y entrenos automáticamente. Tú vives; yo tomo notas. Tus datos son tuyos, siempre.' },
    { sticker: 'estrella', title: 'Escribe tu objetivo 🎯', text: '«Bajar de peso», «ser más fuerte», «ser triatleta»… Como un post-it. La IA lo convierte en un plan con fechas y comidas.' },
    { sticker: 'nibbly', title: 'Colecciona tu progreso 🌟', text: 'Cada hábito cumplido suelta una pegatina. Las doradas son legendarias. Tu salud, convertida en un juego que te cuida.' },
  ];

  const next = () => {
    if (page < pages.length - 1) {
      ref.current?.scrollToIndex({ index: page + 1, animated: true });
    } else {
      router.replace('/');
    }
  };

  return (
    <ScreenBG>
      <FlatList
        ref={ref}
        data={pages}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(p) => p.title}
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={{ width, alignItems: 'center', justifyContent: 'center', padding: 36 }}>
            <Sticker id={item.sticker} size={120} />
            <T style={{ fontSize: 26, fontWeight: '900', textAlign: 'center', marginTop: 26 }}>{item.title}</T>
            <T style={{ fontSize: 15.5, color: t.dim, textAlign: 'center', marginTop: 12, lineHeight: 23 }}>{item.text}</T>
          </View>
        )}
      />
      <View style={{ paddingBottom: insets.bottom + 26, paddingHorizontal: 32 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 7, marginBottom: 18 }}>
          {pages.map((_, i) => (
            <View key={i} style={{ width: page === i ? 22 : 8, height: 8, borderRadius: 4, backgroundColor: page === i ? t.primary : t.border }} />
          ))}
        </View>
        <PillButton label={page === pages.length - 1 ? '¡Empezamos! 🚀' : 'Siguiente'} onPress={next} />
      </View>
    </ScreenBG>
  );
}
