// Conversación por voz — realtime voice UI. The AI controls a dynamic card
// area (fichas, options, text-to-read) while you talk; keyboard optional.

import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, KeyboardAvoidingView, Platform, Pressable, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { Icon } from '@/components/Icon';
import { Sticker } from '@/components/Sticker';
import { Card, CornerButton, FONT, T } from '@/components/ui';
import { useBrand, useTheme } from '@/state/AppContext';

function WaveBar({ delay }: { delay: number }) {
  const v = useRef(new Animated.Value(0.3)).current;
  const t = useTheme();
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.delay(delay),
        Animated.timing(v, { toValue: 1, duration: 380, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
        Animated.timing(v, { toValue: 0.25, duration: 420, easing: Easing.inOut(Easing.quad), useNativeDriver: false }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [v, delay]);
  return (
    <Animated.View
      style={{
        width: 7, borderRadius: 4, backgroundColor: t.primary,
        height: v.interpolate({ inputRange: [0, 1], outputRange: [10, 46] }),
      }}
    />
  );
}

export default function VoiceScreen() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [muted, setMuted] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [text, setText] = useState('');

  return (
    <ScreenBG>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
          <CornerButton glyph="‹" onPress={() => (router.canGoBack() ? router.back() : router.replace('/coach' as never))} />
          <View style={{ alignItems: 'center' }}>
            <T style={{ fontSize: 15, fontWeight: '900' }}>Conversación en vivo</T>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
              <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: t.success }} />
              <T style={{ fontSize: 11.5, color: t.dim }}>escuchando…</T>
            </View>
          </View>
          <CornerButton glyph="⌨" onPress={() => setKeyboard(!keyboard)} />
        </View>

        <View style={{ flex: 1, paddingHorizontal: 20, justifyContent: 'center' }}>
          {/* Mascot + waveform */}
          <View style={{ alignItems: 'center' }}>
            <Sticker id={brand.mascot} size={96} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, height: 50, marginTop: 18 }}>
              {[0, 120, 240, 80, 200, 40, 160, 280, 100].map((d, i) => (
                <WaveBar key={i} delay={d} />
              ))}
            </View>
          </View>

          {/* Live transcript */}
          <Card style={{ marginTop: 22 }} tone="card2">
            <T style={{ fontSize: 11.5, color: t.faint, fontWeight: '800' }}>TRANSCRIPCIÓN EN VIVO</T>
            <T style={{ fontSize: 15, lineHeight: 22, marginTop: 6 }}>
              «Perfecto, Pablo. Para la cena de hoy te propongo dos opciones que encajan con tus 620 kcal restantes. Te las dejo en pantalla: dime <T style={{ fontWeight: '900', color: t.primary }}>una</T> o <T style={{ fontWeight: '900', color: t.primary }}>dos</T>, o pídeme otra cosa.»
            </T>
          </Card>

          {/* AI-controlled dynamic area */}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 12 }}>
            <Card style={{ flex: 1, borderColor: t.primary, borderWidth: 2 }}>
              <T style={{ fontSize: 22 }}>1️⃣ 🐟</T>
              <T style={{ fontSize: 14.5, fontWeight: '800', marginTop: 4 }}>Salmón + aguacate</T>
              <T style={{ fontSize: 12, color: t.dim }}>590 kcal · omega-3</T>
            </Card>
            <Card style={{ flex: 1 }}>
              <T style={{ fontSize: 22 }}>2️⃣ 🍳</T>
              <T style={{ fontSize: 14.5, fontWeight: '800', marginTop: 4 }}>Tortilla + ensalada</T>
              <T style={{ fontSize: 12, color: t.dim }}>465 kcal · rápida</T>
            </Card>
          </View>
          <T style={{ fontSize: 11.5, color: t.faint, textAlign: 'center', marginTop: 10 }}>
            La IA controla esta zona en tiempo real: fichas, opciones o texto para leer.
          </T>
        </View>

        {/* Bottom controls / keyboard */}
        {keyboard ? (
          <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 14, paddingBottom: Math.max(insets.bottom, 10), paddingTop: 8, backgroundColor: t.tabBg, borderTopWidth: 1, borderColor: t.border }}>
            <TextInput
              value={text}
              onChangeText={setText}
              autoFocus
              placeholder="Escribe sin cortar la conversación…"
              placeholderTextColor={t.faint}
              style={{ flex: 1, backgroundColor: t.card2, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10, color: t.text, fontFamily: FONT, fontSize: 15, borderWidth: 1, borderColor: t.border }}
            />
            <Pressable onPress={() => { setText(''); setKeyboard(false); }} style={{ backgroundColor: t.primary, width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' }}>
              <T style={{ color: t.onPrimary, fontSize: 18, fontWeight: '900' }}>↑</T>
            </Pressable>
          </View>
        ) : (
          <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 22, paddingBottom: Math.max(insets.bottom + 8, 20) }}>
            <Pressable
              onPress={() => setMuted(!muted)}
              style={{ width: 62, height: 62, borderRadius: 31, backgroundColor: muted ? t.warning + '33' : t.card, borderWidth: 1.5, borderColor: muted ? t.warning : t.border, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="mic" size={26} color={muted ? t.warning : t.text} />
            </Pressable>
            <Pressable
              onPress={() => router.back()}
              style={{ width: 62, height: 62, borderRadius: 31, backgroundColor: t.danger, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="phoneDown" size={28} color="#FFFFFF" />
            </Pressable>
            <Pressable
              onPress={() => setKeyboard(true)}
              style={{ width: 62, height: 62, borderRadius: 31, backgroundColor: t.card, borderWidth: 1.5, borderColor: t.border, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="keyboard" size={26} color={t.text} />
            </Pressable>
          </View>
        )}
      </KeyboardAvoidingView>
    </ScreenBG>
  );
}
