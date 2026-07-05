// Foto-registro IA — REAL camera capture (expo-camera): shoot several
// photos, see live thumbnails, pick the meal with an Apple-alarm-style
// wheel and caption it. Analysis itself is mocked until the AI backend.

import { CameraView, useCameraPermissions } from 'expo-camera';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { CornerButton, FONT, T } from '@/components/ui';
import { useApp, useTheme } from '@/state/AppContext';

const MEALS = ['☀️ Desayuno', '🥪 Media mañana', '🍽️ Almuerzo', '🍓 Merienda', '🌙 Cena'];
const ITEM_H = 34;

function defaultMeal(): number {
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  if (h < 10) return 0;
  if (h < 12.5) return 1;
  if (h < 16) return 2;
  if (h < 19.5) return 3;
  return 4;
}

/** Apple-alarm-style snap wheel for picking the meal slot. */
function MealWheel({ value, onChange }: { value: number; onChange: (i: number) => void }) {
  const t = useTheme();
  return (
    <View style={{ height: ITEM_H * 3, width: 190 }}>
      <View pointerEvents="none" style={{ position: 'absolute', top: ITEM_H, left: 0, right: 0, height: ITEM_H, borderRadius: 10, backgroundColor: '#FFFFFF1E', borderWidth: 1, borderColor: '#FFFFFF33' }} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_H}
        decelerationRate="fast"
        contentOffset={{ x: 0, y: value * ITEM_H }}
        onMomentumScrollEnd={(e) => onChange(Math.min(MEALS.length - 1, Math.max(0, Math.round(e.nativeEvent.contentOffset.y / ITEM_H))))}
        contentContainerStyle={{ paddingVertical: ITEM_H }}>
        {MEALS.map((m, i) => (
          <View key={m} style={{ height: ITEM_H, alignItems: 'center', justifyContent: 'center' }}>
            <T style={{ color: i === value ? '#FFF' : '#FFFFFF66', fontSize: i === value ? 15 : 13, fontWeight: i === value ? '900' : '600' }}>{m}</T>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default function CameraScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { premium } = useApp();
  const camRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<'back' | 'front'>('back');
  const [shots, setShots] = useState<string[]>([]);
  const [caption, setCaption] = useState('');
  const [meal, setMeal] = useState(defaultMeal());
  const [busy, setBusy] = useState(false);

  const canUseCamera = Platform.OS !== 'web' && permission?.granted;

  const shoot = async () => {
    if (!canUseCamera || busy) {
      // web / no-permission demo: fake thumbnail
      setShots((s) => [...s, `emoji:${['🥗', '🍗', '🍚', '🥑', '🍓'][s.length % 5]}`]);
      return;
    }
    try {
      setBusy(true);
      const photo = await camRef.current?.takePictureAsync({ quality: 0.25, skipProcessing: true });
      if (photo?.uri) setShots((s) => [...s, photo.uri]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#101014' }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {/* Viewfinder */}
        <View style={{ flex: 1 }}>
          {canUseCamera ? (
            <CameraView ref={camRef} facing={facing} style={{ flex: 1 }} />
          ) : (
            <LinearGradient colors={['#1C1C26', '#101014']} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <T style={{ fontSize: 64 }}>🍽️</T>
              {Platform.OS !== 'web' && !permission?.granted && (
                <Pressable onPress={requestPermission} style={{ marginTop: 16, backgroundColor: t.primary, borderRadius: 999, paddingHorizontal: 20, paddingVertical: 10 }}>
                  <T style={{ color: t.onPrimary, fontWeight: '900' }}>Permitir cámara 📷</T>
                </Pressable>
              )}
            </LinearGradient>
          )}

          {/* Overlay top bar */}
          <View style={{ position: 'absolute', top: insets.top + 8, left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
            <CornerButton glyph="✕" onPress={() => (router.canGoBack() ? router.back() : router.replace('/coach' as never))} />
            <View style={{ backgroundColor: '#00000066', borderRadius: 999, paddingHorizontal: 14, justifyContent: 'center' }}>
              <T style={{ color: '#FFF', fontSize: 12.5, fontWeight: '800' }}>
                {premium ? '✨ IA lista para analizar' : '💎 función de Plus · demo'}
              </T>
            </View>
            <Pressable onPress={() => setFacing(facing === 'back' ? 'front' : 'back')} style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: '#00000066', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="flip" size={20} color="#FFF" />
            </Pressable>
          </View>

          {/* Overlay bottom: thumbnails + wheel + shutter */}
          <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0 }}>
            {shots.length > 0 && (
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 72 }} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
                {shots.map((s, i) => (
                  <Pressable key={i} onLongPress={() => setShots(shots.filter((_, j) => j !== i))}>
                    <View style={{ width: 58, height: 58, borderRadius: 13, overflow: 'hidden', borderWidth: 2, borderColor: '#FFFFFF88', backgroundColor: '#FFFFFF18', alignItems: 'center', justifyContent: 'center' }}>
                      {s.startsWith('emoji:') ? (
                        <T style={{ fontSize: 26 }}>{s.slice(6)}</T>
                      ) : (
                        <Image source={{ uri: s }} style={{ width: 58, height: 58 }} />
                      )}
                    </View>
                    <View style={{ position: 'absolute', top: -4, right: -4, backgroundColor: t.success, borderRadius: 8, width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
                      <Icon name="check" size={10} color="#FFF" strokeWidth={3} />
                    </View>
                  </Pressable>
                ))}
              </ScrollView>
            )}
            <T style={{ color: '#FFFFFF77', fontSize: 11, textAlign: 'center', marginTop: 6 }}>
              {shots.length ? 'mantén pulsada una miniatura para borrarla' : 'saca varias fotos seguidas: plato, etiqueta, menú…'}
            </T>

            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 10 }}>
              <MealWheel value={meal} onChange={setMeal} />
              <Pressable
                onPress={shoot}
                style={{
                  width: 76, height: 76, borderRadius: 38, borderWidth: 5, borderColor: '#FFF',
                  backgroundColor: busy ? '#FFFFFF66' : '#FFFFFF33', alignItems: 'center', justifyContent: 'center',
                }}>
                <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: '#FFFFFFDD' }} />
              </Pressable>
              <View style={{ width: 60, alignItems: 'center' }}>
                <T style={{ color: '#FFD96B', fontWeight: '900', fontSize: 13 }}>{shots.length}</T>
                <T style={{ color: '#FFFFFF77', fontSize: 11 }}>fotos</T>
              </View>
            </View>
          </View>
        </View>

        {/* Caption + analyze — stays visible above keyboard */}
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', padding: 12, paddingBottom: Math.max(insets.bottom, 12), backgroundColor: '#16161C' }}>
          <TextInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Contexto: «cena en casa de mis padres»…"
            placeholderTextColor="#FFFFFF55"
            style={{ flex: 1, backgroundColor: '#FFFFFF14', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, color: '#FFF', fontFamily: FONT, fontSize: 14.5 }}
          />
          <Pressable
            onPress={() => router.back()}
            disabled={!shots.length}
            style={{ backgroundColor: shots.length ? t.primary : '#FFFFFF22', paddingHorizontal: 16, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' }}>
            <T style={{ color: '#FFF', fontWeight: '900', fontSize: 13.5 }}>
              {shots.length ? `Analizar → ${MEALS[meal].split(' ').slice(1).join(' ')}` : 'Sin fotos'}
            </T>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
