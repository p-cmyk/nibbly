// Ficha de salud — Apple Salud live data (mock), conditions and injuries.

import React from 'react';
import { View } from 'react-native';

import { Sparkline, WeekBars } from '@/components/charts';
import { Card, Screen, SectionTitle, StatPill, T } from '@/components/ui';
import { DAYS, HEALTHKIT, PROFILE } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

export default function HealthScreen() {
  const t = useTheme();
  const h = HEALTHKIT.hoy;

  return (
    <Screen title="Tu salud ❤️" subtitle="Ficha completa, sincronizada con Apple Salud en tiempo real.">
      <Card style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <T style={{ fontSize: 30 }}>🍎</T>
        <View style={{ flex: 1 }}>
          <T style={{ fontSize: 15.5, fontWeight: '800' }}>Apple Salud conectado</T>
          <T style={{ fontSize: 12.5, color: t.dim }}>Pasos, pulso, sueño y entrenos se leen solos. Tú no haces nada.</T>
        </View>
        <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: t.success }} />
      </Card>

      <SectionTitle>Hoy, en tiempo real</SectionTitle>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <StatPill emoji="👣" value={h.pasos.toLocaleString('es-ES')} label="pasos" color={t.sport} />
        <StatPill emoji="❤️" value={`${h.fcReposo}`} label="ppm reposo" color={t.danger} />
        <StatPill emoji="😴" value={`${h.suenoHoras} h`} label="sueño" color={t.supp} />
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        <StatPill emoji="🔥" value={`${h.kcalActivas}`} label="kcal activas" color={t.food} />
        <StatPill emoji="🫁" value={`${h.vo2max}`} label="VO₂ máx" color={t.water} />
        <StatPill emoji="🪑" value={`${h.horasSedentario} h`} label="sedentario" color={t.warning} />
      </View>

      <SectionTitle>Pasos esta semana</SectionTitle>
      <Card>
        <WeekBars values={HEALTHKIT.pasosSemana} labels={DAYS} color={t.sport} target={8000} format={(v) => `${(v / 1000).toFixed(1)}k`} />
      </Card>

      <SectionTitle>Cuerpo 📏</SectionTitle>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <T style={{ fontSize: 19, fontWeight: '900' }}>{PROFILE.pesoKg} kg</T>
            <T style={{ fontSize: 11.5, color: t.dim }}>peso</T>
          </View>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <T style={{ fontSize: 19, fontWeight: '900' }}>{PROFILE.alturaCm} cm</T>
            <T style={{ fontSize: 11.5, color: t.dim }}>altura</T>
          </View>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <T style={{ fontSize: 19, fontWeight: '900' }}>{PROFILE.imc}</T>
            <T style={{ fontSize: 11.5, color: t.dim }}>IMC</T>
          </View>
          <View style={{ alignItems: 'center', flex: 1 }}>
            <T style={{ fontSize: 19, fontWeight: '900' }}>{PROFILE.edad}</T>
            <T style={{ fontSize: 11.5, color: t.dim }}>años</T>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14, backgroundColor: t.card2, borderRadius: 14, padding: 10 }}>
          <T style={{ fontSize: 12.5, color: t.dim }}>❤️ Pulso en reposo (7 días)</T>
          <Sparkline values={HEALTHKIT.fcSemana} color={t.danger} />
        </View>
      </Card>

      <SectionTitle>Condiciones 🩹</SectionTitle>
      {PROFILE.condiciones.map((c) => (
        <Card key={c.id} style={{ marginBottom: 8, paddingVertical: 12 }}>
          <T style={{ fontSize: 15, fontWeight: '800' }}>{c.nombre}</T>
          <T style={{ fontSize: 12.5, color: t.dim, marginTop: 3, lineHeight: 18 }}>{c.nota}</T>
        </Card>
      ))}

      <SectionTitle>Lesiones 🦴</SectionTitle>
      {PROFILE.lesiones.map((l) => (
        <Card key={l.id} style={{ marginBottom: 8, paddingVertical: 12 }}>
          <T style={{ fontSize: 15, fontWeight: '800' }}>{l.nombre}</T>
          <T style={{ fontSize: 12.5, color: t.dim, marginTop: 3, lineHeight: 18 }}>{l.nota}</T>
        </Card>
      ))}

      <T style={{ fontSize: 12, color: t.faint, textAlign: 'center', marginTop: 12, lineHeight: 17 }}>
        Todo tu plan (calorías, deporte, franjas) se calcula a partir de esta ficha.{'\n'}Tus datos de salud nunca salen de tu dispositivo sin tu permiso.
      </T>
    </Screen>
  );
}
