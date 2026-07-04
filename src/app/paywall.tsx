// Paywall — free vs premium plans; demo toggle activates premium locally.

import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, PillButton, Screen, T } from '@/components/ui';
import { useApp, useBrand, useTheme } from '@/state/AppContext';

const FREE = ['Plan semanal automático', 'Registro de agua, comida y deporte', 'Pegatinas y objetivos', 'IA ligera para dudas rápidas'];
const PLUS = ['Doctora IA · análisis profundo semanal', 'Matriz de Decisiones aplicada a tu app', 'Foto-registro con cámara y vídeo', 'Conversación por voz en tiempo real', 'Histórico completo de Apple Salud', 'Comparador «tu yo del pasado»'];

export default function PaywallScreen() {
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const { premium, setPremium } = useApp();

  return (
    <Screen title={`${brand.name}+ 💎`} subtitle="La revolución IA de tu salud, completa.">
      <View style={{ alignItems: 'center', marginTop: 8 }}>
        <Sticker id={brand.mascot} size={72} />
      </View>

      <Card style={{ marginTop: 16, borderColor: t.primary, borderWidth: 2 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <T style={{ fontSize: 18, fontWeight: '900' }}>{brand.name}+</T>
          <View style={{ alignItems: 'flex-end' }}>
            <T style={{ fontSize: 22, fontWeight: '900', color: t.primary }}>6,99 €/mes</T>
            <T style={{ fontSize: 11.5, color: t.dim }}>o 59 €/año (−30 %)</T>
          </View>
        </View>
        {PLUS.map((f) => (
          <T key={f} style={{ fontSize: 13.5, marginTop: 8, lineHeight: 19 }}>
            <T style={{ color: t.success, fontWeight: '900' }}>✓ </T>{f}
          </T>
        ))}
        <PillButton
          label={premium ? '✓ Premium activo (demo)' : 'Probar 14 días gratis'}
          tone={premium ? 'soft' : 'primary'}
          onPress={() => { setPremium(true); setTimeout(() => router.back(), 500); }}
          style={{ marginTop: 14 }}
        />
      </Card>

      <Card style={{ marginTop: 12 }}>
        <T style={{ fontSize: 16, fontWeight: '900' }}>Gratis, para siempre</T>
        {FREE.map((f) => (
          <T key={f} style={{ fontSize: 13.5, marginTop: 8, color: t.dim, lineHeight: 19 }}>
            <T style={{ fontWeight: '900' }}>· </T>{f}
          </T>
        ))}
        {premium && (
          <PillButton label="Volver al plan gratis (demo)" tone="outline" onPress={() => setPremium(false)} style={{ marginTop: 12 }} />
        )}
      </Card>

      <T style={{ fontSize: 11.5, color: t.faint, textAlign: 'center', marginTop: 14, lineHeight: 17 }}>
        Suscripción gestionada por el App Store · cancela cuando quieras.{'\n'}Demo: el botón activa Premium localmente para que explores todo.
      </T>
    </Screen>
  );
}
