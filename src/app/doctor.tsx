// Doctora IA · Decisiones — deep analysis matrix. The AI reviews everything
// (diet, habits, health data), asks gentle questions and proposes changes
// as swipeable cards you accept or discard. Premium feature with free teaser.

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { DOCTOR_CARDS, type DoctorCard } from '@/data/mock';
import { useApp, useBrand, useTheme } from '@/state/AppContext';

const TYPE_STYLE: Record<DoctorCard['tipo'], { label: string; color: string }> = {
  detección: { label: 'DETECTADO', color: '#F0AF5B' },
  propuesta: { label: 'PROPUESTA', color: '#6FA8FF' },
  pregunta: { label: 'PREGUNTA', color: '#B48BE8' },
  logro: { label: 'LOGRO', color: '#72C48D' },
};

export default function DoctorScreen() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const { premium } = useApp();
  const { width } = useWindowDimensions();
  const [states, setStates] = useState<Record<string, DoctorCard['estado']>>(
    Object.fromEntries(DOCTOR_CARDS.map((c) => [c.id, c.estado])),
  );

  const setCard = (id: string, estado: DoctorCard['estado']) => setStates((s) => ({ ...s, [id]: estado }));
  const accepted = Object.values(states).filter((s) => s === 'aceptada').length;

  if (!premium) {
    return (
      <Screen title="Doctora IA 🩺" subtitle="El lugar donde la IA piensa en profundidad sobre ti.">
        <View style={{ alignItems: 'center', marginTop: 26 }}>
          <Sticker id={brand.mascot} size={90} />
          <T style={{ fontSize: 20, fontWeight: '900', marginTop: 16, textAlign: 'center' }}>
            Tu nutricionista personal,{'\n'}disponible 24/7
          </T>
        </View>
        {[
          ['🔍', 'Análisis profundo semanal de dieta, sueño, deporte e hidratación'],
          ['🗂️', 'Matriz de decisiones: tarjetas con lo que ha detectado y lo que propone cambiar'],
          ['🗣️', 'Te pregunta con calma, como una doctora de verdad — por chat, voz o «correo»'],
          ['📸', 'Foto-registro: apunta con la cámara y la IA calcula todo'],
          ['🕰️', 'Compara tu vida actual con tus mejores épocas usando tu histórico de Salud'],
        ].map(([e, txt]) => (
          <Card key={txt} style={{ marginTop: 10, paddingVertical: 12 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <T style={{ fontSize: 24 }}>{e}</T>
              <T style={{ flex: 1, fontSize: 13.5, lineHeight: 19 }}>{txt}</T>
            </View>
          </Card>
        ))}
        <PillButton label={`💎 Desbloquear con ${brand.name}+`} onPress={() => router.push('/paywall')} style={{ marginTop: 18 }} />
        <T style={{ fontSize: 12, color: t.faint, textAlign: 'center', marginTop: 10 }}>
          La versión gratis sigue funcionando sola, con IA ligera.
        </T>
      </Screen>
    );
  }

  return (
    <Screen title="Decisiones 🩺" subtitle={`${brand.name} ha analizado tu semana. ${accepted} cambios aplicados a tu app.`}>
      {/* Matrix — horizontal swipeable cards */}
      <SectionTitle>La matriz de esta semana</SectionTitle>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} snapToInterval={width - 64} decelerationRate="fast" contentContainerStyle={{ gap: 12, paddingRight: 20 }}>
        {DOCTOR_CARDS.map((c) => {
          const st = TYPE_STYLE[c.tipo];
          const estado = states[c.id];
          return (
            <View key={c.id} style={{ width: width - 76 }}>
              <Card style={{ minHeight: 210, borderColor: st.color + '66', borderWidth: 1.5, opacity: estado === 'descartada' ? 0.45 : 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <View style={{ backgroundColor: st.color + '26', borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
                    <T style={{ fontSize: 11, fontWeight: '900', color: st.color }}>{st.label}</T>
                  </View>
                  <T style={{ fontSize: 26 }}>{c.emoji}</T>
                </View>
                <T style={{ fontSize: 17.5, fontWeight: '900', marginTop: 8 }}>{c.titulo}</T>
                <T style={{ fontSize: 13, color: t.dim, marginTop: 5, lineHeight: 19, flex: 1 }}>{c.detalle}</T>
                <View style={{ backgroundColor: t.card2, borderRadius: 12, padding: 10, marginTop: 10 }}>
                  <T style={{ fontSize: 12.5, fontWeight: '800' }}>→ {c.accion}</T>
                </View>
                <View style={{ flexDirection: 'row', gap: 8, marginTop: 12 }}>
                  {estado === 'aceptada' ? (
                    <View style={{ flex: 1, backgroundColor: t.success + '22', borderRadius: 999, paddingVertical: 9, alignItems: 'center' }}>
                      <T style={{ color: t.success, fontWeight: '900', fontSize: 13.5 }}>✓ Aplicado en tu app</T>
                    </View>
                  ) : (
                    <>
                      <Pressable onPress={() => setCard(c.id, 'aceptada')} style={{ flex: 1, backgroundColor: t.primary, borderRadius: 999, paddingVertical: 9, alignItems: 'center' }}>
                        <T style={{ color: t.onPrimary, fontWeight: '900', fontSize: 13.5 }}>Aceptar</T>
                      </Pressable>
                      <Pressable onPress={() => setCard(c.id, 'descartada')} style={{ flex: 1, backgroundColor: t.card2, borderRadius: 999, paddingVertical: 9, alignItems: 'center', borderWidth: 1, borderColor: t.border }}>
                        <T style={{ fontWeight: '800', fontSize: 13.5, color: t.dim }}>Ahora no</T>
                      </Pressable>
                    </>
                  )}
                </View>
              </Card>
            </View>
          );
        })}
      </ScrollView>
      <T style={{ fontSize: 11.5, color: t.faint, marginTop: 8, textAlign: 'center' }}>Desliza para ver las {DOCTOR_CARDS.length} tarjetas →</T>

      {/* Talk to the doctor */}
      <SectionTitle>Consulta con calma 🛋️</SectionTitle>
      <Card>
        <T style={{ fontSize: 13.5, lineHeight: 20 }}>
          La doctora te hace preguntas sencillas, con pausas, a tu ritmo. Elige un tema y cómo quieres hablar:
        </T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
          {['🍽️ Hábitos de comida', '😴 Sueño', '🧠 Energía y ánimo', '🏃 Volver al deporte', '🕰️ Mi yo del pasado'].map((tema) => (
            <View key={tema} style={{ backgroundColor: t.card2, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7, borderWidth: 1, borderColor: t.border }}>
              <T style={{ fontSize: 12.5, fontWeight: '700' }}>{tema}</T>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
          <PillButton label="🎙️ Por voz" onPress={() => router.push('/voice')} style={{ flex: 1 }} />
          <PillButton label="💬 Por chat" tone="soft" onPress={() => router.push('/chat/new' as never)} style={{ flex: 1 }} />
        </View>
      </Card>

      <T style={{ fontSize: 11.5, color: t.faint, textAlign: 'center', marginTop: 14, lineHeight: 17 }}>
        {brand.name} te acompaña, pero no sustituye a tu médico.{'\n'}Ante síntomas serios, te recomendará siempre consultar a un profesional.
      </T>
    </Screen>
  );
}
