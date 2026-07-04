// Coach — the AI hub: realtime voice, dictation, chat sessions history
// and the premium AI doctor ("Decisiones").

import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Blob, ScreenBG } from '@/components/backgrounds';
import { Sticker } from '@/components/Sticker';
import { Card, PillButton, SectionTitle, T, Title } from '@/components/ui';
import { CHAT_SESSIONS, DOCTOR_CARDS } from '@/data/mock';
import { useApp, useBrand, useTheme } from '@/state/AppContext';

export default function CoachScreen() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { premium } = useApp();
  const news = DOCTOR_CARDS.filter((c) => c.estado === 'nueva').length;

  return (
    <ScreenBG>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingTop: insets.top + 14, paddingHorizontal: 20 }}>
          <Title>Coach ✨</Title>
          <T style={{ color: t.dim, fontSize: 14, marginTop: 3 }}>
            Habla con {brand.name} de comida, deporte, sueño… de lo que quieras.
          </T>

          {/* Hero: talk now */}
          <Card style={{ marginTop: 16, overflow: 'hidden' }}>
            <Blob color={t.primary + '33'} size={190} style={{ right: -50, top: -60 }} />
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <Sticker id={brand.mascot} size={62} />
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 18, fontWeight: '900' }}>¿Hablamos?</T>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 2, lineHeight: 18 }}>
                  Conversación en tiempo real con voz, o escribe si lo prefieres.
                </T>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
              <PillButton label="🎙️ Conversación" onPress={() => router.push('/voice')} style={{ flex: 1 }} />
              <PillButton label="⌨️ Chat nuevo" tone="soft" onPress={() => router.push('/chat/new' as never)} style={{ flex: 1 }} />
            </View>
          </Card>

          {/* Doctor */}
          <Card
            style={{ marginTop: 12, borderColor: t.accent + '77', borderWidth: 1.5 }}
            onPress={() => router.push('/doctor')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <T style={{ fontSize: 34 }}>🩺</T>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <T style={{ fontSize: 17, fontWeight: '900' }}>Doctora IA · Decisiones</T>
                  {!premium && (
                    <View style={{ backgroundColor: t.warning + '33', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 }}>
                      <T style={{ fontSize: 11, fontWeight: '900', color: t.warning }}>💎 PLUS</T>
                    </View>
                  )}
                </View>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 2, lineHeight: 18 }}>
                  Análisis profundo de tu dieta, hábitos y datos de Salud. {news} tarjetas nuevas esperándote.
                </T>
              </View>
              <T style={{ fontSize: 20, color: t.faint }}>›</T>
            </View>
          </Card>

          {/* Photo AI */}
          <Card style={{ marginTop: 12 }} onPress={() => router.push('/camera')}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <T style={{ fontSize: 34 }}>📸</T>
              <View style={{ flex: 1 }}>
                <T style={{ fontSize: 17, fontWeight: '900' }}>Foto-registro IA</T>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 2, lineHeight: 18 }}>
                  Graba o fotografía tu plato: la IA identifica alimentos y calcula macros sola.
                </T>
              </View>
              <T style={{ fontSize: 20, color: t.faint }}>›</T>
            </View>
          </Card>

          {/* History */}
          <SectionTitle>Conversaciones anteriores 🗂️</SectionTitle>
          <T style={{ fontSize: 12.5, color: t.faint, marginBottom: 10, lineHeight: 18 }}>
            Cada chat empieza limpio, pero {brand.name} recuerda lo importante de los anteriores.
          </T>
          {CHAT_SESSIONS.map((s) => (
            <Card key={s.id} style={{ marginBottom: 10, paddingVertical: 13 }} onPress={() => router.push(`/chat/${s.id}` as never)}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <T style={{ fontSize: 15.5, fontWeight: '800' }}>{s.titulo}</T>
                  <T style={{ fontSize: 12.5, color: t.dim, marginTop: 2 }} numberOfLines={1}>
                    {s.mensajes[s.mensajes.length - 1].text}
                  </T>
                </View>
                <T style={{ fontSize: 12, color: t.faint, marginLeft: 10 }}>{s.fecha}</T>
              </View>
            </Card>
          ))}

          {!premium && (
            <Pressable onPress={() => router.push('/paywall')}>
              <View style={{ marginTop: 8, borderRadius: t.radius, padding: 16, backgroundColor: t.primary + '22', borderWidth: 1.5, borderColor: t.primary + '55' }}>
                <T style={{ fontSize: 15, fontWeight: '900' }}>💎 {brand.name}+ — IA completa</T>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 3, lineHeight: 18 }}>
                  La versión gratis usa IA ligera. Con {brand.name}+ desbloqueas la doctora, el foto-registro y análisis profundos.
                </T>
              </View>
            </Pressable>
          )}
        </View>
      </ScrollView>
    </ScreenBG>
  );
}
