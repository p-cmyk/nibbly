// Código de barras — scan a product and get its ficha instantly (mock).
// Real version: expo-camera barcode scanning + OpenFoodFacts / own DB.

import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { Sticker } from '@/components/Sticker';
import { CornerButton, MacroBar, PillButton, T } from '@/components/ui';
import { useTheme } from '@/state/AppContext';

export default function BarcodeScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [found, setFound] = useState(false);
  const [added, setAdded] = useState(false);
  const line = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(line, { toValue: 1, duration: 1300, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(line, { toValue: 0, duration: 1300, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ]),
    );
    loop.start();
    const timer = setTimeout(() => setFound(true), 2600);
    return () => { loop.stop(); clearTimeout(timer); };
  }, [line]);

  return (
    <View style={{ flex: 1, backgroundColor: '#101014' }}>
      <LinearGradient colors={['#1C1C26', '#101014']} style={{ flex: 1 }}>
        <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
          <CornerButton glyph="✕" onPress={() => (router.canGoBack() ? router.back() : router.replace('/input' as never))} />
          <View style={{ backgroundColor: '#FFFFFF22', borderRadius: 999, paddingHorizontal: 14, justifyContent: 'center' }}>
            <T style={{ color: '#FFF', fontSize: 12.5, fontWeight: '800' }}>Escáner de productos</T>
          </View>
          <View style={{ width: 44 }} />
        </View>

        {/* Scan frame */}
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <View style={{ width: 260, height: 160 }}>
            {/* corner brackets */}
            {([['top', 'left'], ['top', 'right'], ['bottom', 'left'], ['bottom', 'right']] as const).map(([v, h]) => (
              <View
                key={`${v}${h}`}
                style={{
                  position: 'absolute', [v]: 0, [h]: 0, width: 34, height: 34,
                  [`border${v[0].toUpperCase() + v.slice(1)}Width`]: 4,
                  [`border${h[0].toUpperCase() + h.slice(1)}Width`]: 4,
                  borderColor: found ? '#7FD08E' : '#FFFFFF',
                  borderRadius: 4,
                } as object}
              />
            ))}
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', opacity: 0.5 }}>
              <Icon name="barcode" size={90} color="#FFFFFF66" strokeWidth={1.5} />
            </View>
            {!found && (
              <Animated.View
                style={{
                  position: 'absolute', left: 8, right: 8, height: 3, borderRadius: 2, backgroundColor: '#FF6E8C',
                  shadowColor: '#FF6E8C', shadowOpacity: 0.9, shadowRadius: 8, shadowOffset: { width: 0, height: 0 },
                  transform: [{ translateY: line.interpolate({ inputRange: [0, 1], outputRange: [6, 150] }) }],
                }}
              />
            )}
          </View>
          <T style={{ color: '#FFFFFF88', fontSize: 13.5, marginTop: 18, fontWeight: '600' }}>
            {found ? '✓ Producto reconocido' : 'Alinea el código de barras dentro del marco'}
          </T>
        </View>

        {/* Result card */}
        {found && (
          <View style={{ backgroundColor: t.card, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 20, paddingBottom: insets.bottom + 20 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Sticker id="leche" size={52} />
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 17, fontWeight: '900' }}>Yogur griego sin lactosa</T>
                <T style={{ fontSize: 12.5, color: t.dim }}>8480000123456 · ración 125 g</T>
                <View style={{ flexDirection: 'row', gap: 6, marginTop: 5 }}>
                  <View style={{ backgroundColor: t.success + '26', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 }}>
                    <T style={{ fontSize: 11, fontWeight: '900', color: t.success }}>BUEN PROCESADO</T>
                  </View>
                  <View style={{ backgroundColor: t.warning + '26', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 2 }}>
                    <T style={{ fontSize: 11, fontWeight: '900', color: t.warning }}>NUTRI-SCORE B</T>
                  </View>
                </View>
              </View>
              <T style={{ fontSize: 20, fontWeight: '900' }}>121 kcal</T>
            </View>
            <View style={{ marginTop: 14 }}>
              <MacroBar prot={11} carb={5} grasa={6} />
            </View>
            <T style={{ fontSize: 12, color: t.dim, marginTop: 10, lineHeight: 17 }}>
              💡 Encaja con tu intolerancia a la lactosa y te acerca al objetivo de proteína. Ideal para la media mañana.
            </T>
            <PillButton
              label={added ? '✓ Añadido a media mañana' : '＋ Añadir a media mañana'}
              tone={added ? 'soft' : 'primary'}
              onPress={() => { setAdded(true); setTimeout(() => router.back(), 700); }}
              style={{ marginTop: 14 }}
            />
          </View>
        )}
      </LinearGradient>
    </View>
  );
}
