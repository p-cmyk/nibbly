// Registro rápido — the "+" modal. One tap to log water, food, sport,
// mood, supplements, meds or open the AI photo capture.

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Screen, T } from '@/components/ui';
import { useTheme } from '@/state/AppContext';

const MOODS = ['😄', '🙂', '😐', '😮‍💨', '🤕', '😴'];

export default function InputModal() {
  const t = useTheme();
  const router = useRouter();
  const [mood, setMood] = useState<string | null>(null);

  const items: { emoji: string; label: string; sub: string; color: string; go: () => void }[] = [
    { emoji: '💧', label: 'Agua', sub: 'Tanque arrastrable', color: t.water, go: () => router.push('/water') },
    { emoji: '🍽️', label: 'Comida', sub: 'Plan o libre', color: t.food, go: () => router.push('/plan' as never) },
    { emoji: '🏃', label: 'Deporte', sub: 'Sesión o paseo', color: t.sport, go: () => router.push('/sport') },
    { emoji: '💊', label: 'Suplemento', sub: 'Marcar toma', color: t.supp, go: () => router.push('/supplements') },
    { emoji: '📸', label: 'Foto IA', sub: 'La IA lo calcula', color: t.primary, go: () => router.push('/camera') },
    { emoji: '🏷️', label: 'Código de barras', sub: 'Escanea el producto', color: t.accent, go: () => router.push('/barcode' as never) },
    { emoji: '💉', label: 'Medicación', sub: 'Registro privado', color: t.med, go: () => router.push('/editor/medicacion' as never) },
  ];

  return (
    <Screen title="Registrar ✏️" subtitle="¿Qué quieres apuntar? Un toque y listo." back>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
        {items.map((it) => (
          <Pressable
            key={it.label}
            onPress={it.go}
            style={({ pressed }) => ({
              width: '48%', borderRadius: 22, padding: 16,
              backgroundColor: it.color + (t.dark ? '2E' : '22'),
              borderWidth: 1.5, borderColor: it.color + '66',
              opacity: pressed ? 0.7 : 1,
            })}>
            <T style={{ fontSize: 30 }}>{it.emoji}</T>
            <T style={{ fontSize: 16.5, fontWeight: '900', marginTop: 6 }}>{it.label}</T>
            <T style={{ fontSize: 12, color: t.dim, marginTop: 1 }}>{it.sub}</T>
          </Pressable>
        ))}
      </View>

      {/* Estado / mood inline */}
      <View style={{ marginTop: 16, backgroundColor: t.card, borderRadius: 22, borderWidth: 1, borderColor: t.border, padding: 16 }}>
        <T style={{ fontSize: 16.5, fontWeight: '900' }}>🧠 ¿Cómo estás ahora?</T>
        <T style={{ fontSize: 12.5, color: t.dim, marginTop: 2 }}>
          Cansancio, estrés, ánimo… la IA lo cruza con tu sueño y tu comida.
        </T>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
          {MOODS.map((m) => (
            <Pressable
              key={m}
              onPress={() => setMood(m)}
              style={{
                width: 46, height: 46, borderRadius: 23, alignItems: 'center', justifyContent: 'center',
                backgroundColor: mood === m ? t.mood + '44' : t.card2,
                borderWidth: 2, borderColor: mood === m ? t.mood : t.border,
              }}>
              <T style={{ fontSize: 24 }}>{m}</T>
            </Pressable>
          ))}
        </View>
        {mood && (
          <T style={{ fontSize: 13, color: t.success, fontWeight: '700', marginTop: 10, textAlign: 'center' }}>
            Estado registrado {mood} — gracias, esto mejora tus recomendaciones ✨
          </T>
        )}
      </View>

      <T style={{ fontSize: 12.5, color: t.faint, textAlign: 'center', marginTop: 16, lineHeight: 18 }}>
        Consejo: también puedes registrar por voz desde Coach 🎙️
      </T>
    </Screen>
  );
}
