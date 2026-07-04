// Foto-registro IA — mock capture UI: shoot several photos/video frames,
// see thumbnails while you keep shooting, caption with adaptive keyboard.

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CornerButton, FONT, T } from '@/components/ui';
import { useApp, useTheme } from '@/state/AppContext';

const FAKE_SHOTS = ['🥗', '🍗', '🍚', '🥑', '🍓', '🥛', '🍲', '🍌'];

export default function CameraScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { premium } = useApp();
  const [mode, setMode] = useState<'foto' | 'video'>('foto');
  const [shots, setShots] = useState<string[]>([]);
  const [caption, setCaption] = useState('');
  const [rec, setRec] = useState(false);

  const shoot = () => {
    if (mode === 'video') {
      setRec(!rec);
      if (!rec) setShots((s) => [...s, '🎞️']);
      return;
    }
    setShots((s) => [...s, FAKE_SHOTS[s.length % FAKE_SHOTS.length]]);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#101014' }}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {/* Viewfinder */}
        <LinearGradient colors={['#1C1C26', '#101014']} style={{ flex: 1 }}>
          <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', justifyContent: 'space-between' }}>
            <CornerButton glyph="✕" onPress={() => (router.canGoBack() ? router.back() : router.replace('/coach' as never))} />
            <View style={{ backgroundColor: '#FFFFFF22', borderRadius: 999, paddingHorizontal: 14, justifyContent: 'center' }}>
              <T style={{ color: '#FFF', fontSize: 12.5, fontWeight: '800' }}>
                {premium ? '✨ IA lista para analizar' : '💎 función de Nibbly+ · demo'}
              </T>
            </View>
            <CornerButton glyph="⟳" />
          </View>

          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            {rec && (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#FF4B4B' }} />
                <T style={{ color: '#FFF', fontWeight: '800' }}>GRABANDO — la IA extrae fotogramas comprimidos</T>
              </View>
            )}
            <T style={{ fontSize: 74 }}>{mode === 'foto' ? '🍽️' : '🎥'}</T>
            <T style={{ color: '#FFFFFF99', fontSize: 13.5, textAlign: 'center', marginTop: 12, lineHeight: 19, paddingHorizontal: 40 }}>
              Apunta al plato, la nevera o el menú.{'\n'}Dispara varias veces seguidas: puedes revisar mientras sigues sacando.
            </T>
          </View>

          {/* Thumbnails strip */}
          {shots.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ maxHeight: 74 }} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
              {shots.map((s, i) => (
                <Pressable key={i} onLongPress={() => setShots(shots.filter((_, j) => j !== i))}>
                  <View style={{ width: 60, height: 60, borderRadius: 14, backgroundColor: '#FFFFFF18', borderWidth: 1.5, borderColor: '#FFFFFF44', alignItems: 'center', justifyContent: 'center' }}>
                    <T style={{ fontSize: 27 }}>{s}</T>
                    <View style={{ position: 'absolute', top: -4, right: -4, backgroundColor: t.success, borderRadius: 8, width: 16, height: 16, alignItems: 'center', justifyContent: 'center' }}>
                      <T style={{ fontSize: 9, color: '#FFF', fontWeight: '900' }}>✓</T>
                    </View>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          )}

          {/* Controls */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 26, paddingVertical: 14 }}>
            <Pressable onPress={() => setMode('foto')}>
              <T style={{ color: mode === 'foto' ? '#FFD96B' : '#FFFFFF77', fontWeight: '900', fontSize: 14 }}>FOTO</T>
            </Pressable>
            <Pressable
              onPress={shoot}
              style={{
                width: 76, height: 76, borderRadius: 38, borderWidth: 5, borderColor: '#FFF',
                backgroundColor: mode === 'video' ? (rec ? '#FF4B4B' : '#FF4B4B88') : '#FFFFFF33',
                alignItems: 'center', justifyContent: 'center',
              }}>
              {mode === 'video' && rec && <View style={{ width: 26, height: 26, borderRadius: 6, backgroundColor: '#FFF' }} />}
            </Pressable>
            <Pressable onPress={() => setMode('video')}>
              <T style={{ color: mode === 'video' ? '#FFD96B' : '#FFFFFF77', fontWeight: '900', fontSize: 14 }}>VÍDEO</T>
            </Pressable>
          </View>
        </LinearGradient>

        {/* Caption + send — stays visible above keyboard */}
        <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', padding: 12, paddingBottom: Math.max(insets.bottom, 12), backgroundColor: '#16161C' }}>
          <TextInput
            value={caption}
            onChangeText={setCaption}
            placeholder="Añade contexto: «cena en casa de mis padres»…"
            placeholderTextColor="#FFFFFF55"
            style={{ flex: 1, backgroundColor: '#FFFFFF14', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, color: '#FFF', fontFamily: FONT, fontSize: 14.5 }}
          />
          <Pressable
            onPress={() => router.back()}
            style={{ backgroundColor: shots.length ? t.primary : '#FFFFFF22', paddingHorizontal: 18, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' }}>
            <T style={{ color: '#FFF', fontWeight: '900', fontSize: 14 }}>
              {shots.length ? `Analizar ${shots.length} 🚀` : 'Enviar'}
            </T>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
