// Editor de periodicidad — the dedicated UI for editing WHEN and HOW MUCH
// of anything: supplements, meals, sports, meds. Micro-graphics included.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Sparkline } from '@/components/charts';
import { Sticker } from '@/components/Sticker';
import { Card, Chip, PillButton, Screen, SectionTitle, T } from '@/components/ui';
import { DAYS, foodById, mealById, sportById, suppById } from '@/data/mock';
import { useTheme } from '@/state/AppContext';

const PERIODS = ['Todos los días', 'Días concretos', 'Semanal', 'Mensual'];
const MOMENTS = ['🌅 Mañana', '🌞 Mediodía', '🌇 Tarde', '🌙 Noche'];

export default function EditorScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const router = useRouter();

  // Resolve whatever kind of item this is
  const target = useMemo(() => {
    const supp = suppById(id ?? '');
    if (supp) return { nombre: supp.nombre, sticker: supp.sticker, unidad: supp.dosis, dias: supp.dias };
    const sport = sportById(id ?? '');
    if (sport) return { nombre: sport.nombre, sticker: sport.sticker, unidad: '45 min', dias: [true, false, true, false, true, false, false] };
    const food = foodById(id ?? '');
    if (food) return { nombre: food.nombre, sticker: food.sticker, unidad: '150 g', dias: [true, true, true, true, true, false, false] };
    const meal = mealById(id ?? '');
    if (meal) return { nombre: meal.titulo, stickers: meal.items.map((i) => foodById(i.foodId)?.sticker ?? 'estrella'), unidad: '1 ración', dias: [true, true, true, true, true, true, true] };
    return { nombre: id === 'medicacion' ? 'Medicación' : 'Nuevo elemento', sticker: 'estrella', unidad: '1 unidad', dias: [true, true, true, true, true, true, true] };
  }, [id]) as { nombre: string; sticker?: string; stickers?: string[]; unidad: string; dias: boolean[] };

  const [period, setPeriod] = useState(1);
  const [days, setDays] = useState<boolean[]>(target.dias);
  const [moment, setMoment] = useState(0);
  const [qty, setQty] = useState(1);
  const [hour, setHour] = useState(8);
  const [saved, setSaved] = useState(false);

  const toggleDay = (i: number) => {
    const next = [...days];
    next[i] = !next[i];
    setDays(next);
  };

  const activeDays = days.filter(Boolean).length;

  return (
    <Screen title="Editar toma 🗓️" subtitle={`Periodicidad, momento y cantidad de «${target.nombre}».`}>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8 }}>
        {(target.stickers ?? [target.sticker ?? 'estrella']).slice(0, 4).map((s, i) => (
          <View key={`${s}-${i}`} style={{ marginLeft: i === 0 ? 0 : -18 }}>
            <Sticker id={s} size={i === 0 ? 60 : 48} />
          </View>
        ))}
      </View>

      <SectionTitle>Periodicidad</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {PERIODS.map((p, i) => (
          <Chip key={p} label={p} active={period === i} onPress={() => setPeriod(i)} />
        ))}
      </View>

      <SectionTitle>Días de la semana</SectionTitle>
      <View style={{ flexDirection: 'row', gap: 7 }}>
        {DAYS.map((d, i) => (
          <Pressable
            key={d}
            onPress={() => toggleDay(i)}
            style={{
              flex: 1, aspectRatio: 0.82, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
              backgroundColor: days[i] ? t.primary : t.card,
              borderWidth: 1.5, borderColor: days[i] ? t.primary : t.border,
            }}>
            <T style={{ fontSize: 12, fontWeight: '900', color: days[i] ? t.onPrimary : t.dim }}>{d}</T>
            <T style={{ fontSize: 13, color: days[i] ? t.onPrimary : t.faint }}>{days[i] ? '✓' : '·'}</T>
          </Pressable>
        ))}
      </View>
      <T style={{ fontSize: 12.5, color: t.dim, marginTop: 8 }}>
        {activeDays} días/semana · {activeDays * 4} tomas al mes
      </T>

      <SectionTitle>Momento del día</SectionTitle>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {MOMENTS.map((m, i) => (
          <Chip key={m} label={m} active={moment === i} onPress={() => setMoment(i)} />
        ))}
      </View>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        {/* Hour stepper */}
        <Card style={{ flex: 1, alignItems: 'center', paddingVertical: 12 }}>
          <T style={{ fontSize: 12, color: t.dim, fontWeight: '700' }}>HORA APROX.</T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 6 }}>
            <Pressable onPress={() => setHour((h) => Math.max(0, h - 1))} hitSlop={8}>
              <T style={{ fontSize: 26, color: t.primary, fontWeight: '900' }}>−</T>
            </Pressable>
            <T style={{ fontSize: 22, fontWeight: '900' }}>{String(hour).padStart(2, '0')}:00</T>
            <Pressable onPress={() => setHour((h) => Math.min(23, h + 1))} hitSlop={8}>
              <T style={{ fontSize: 26, color: t.primary, fontWeight: '900' }}>＋</T>
            </Pressable>
          </View>
          <T style={{ fontSize: 11, color: t.faint, marginTop: 4 }}>franja flexible ±90 min</T>
        </Card>
        {/* Quantity stepper */}
        <Card style={{ flex: 1, alignItems: 'center', paddingVertical: 12 }}>
          <T style={{ fontSize: 12, color: t.dim, fontWeight: '700' }}>CANTIDAD</T>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 6 }}>
            <Pressable onPress={() => setQty((q) => Math.max(1, q - 1))} hitSlop={8}>
              <T style={{ fontSize: 26, color: t.primary, fontWeight: '900' }}>−</T>
            </Pressable>
            <T style={{ fontSize: 22, fontWeight: '900' }}>{qty}×</T>
            <Pressable onPress={() => setQty((q) => Math.min(9, q + 1))} hitSlop={8}>
              <T style={{ fontSize: 26, color: t.primary, fontWeight: '900' }}>＋</T>
            </Pressable>
          </View>
          <T style={{ fontSize: 11, color: t.faint, marginTop: 4 }}>{target.unidad}</T>
        </Card>
      </View>

      {/* Micro-graphics */}
      <SectionTitle>Micro-vista 📈</SectionTitle>
      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <T style={{ fontSize: 13.5, fontWeight: '800' }}>Adherencia últimas 8 semanas</T>
            <T style={{ fontSize: 12, color: t.dim, marginTop: 2 }}>media 87 % · racha actual 12 días</T>
          </View>
          <Sparkline values={[70, 85, 80, 92, 88, 95, 90, 96]} width={110} height={34} color={t.success} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 14 }}>
          {Array.from({ length: 28 }, (_, i) => {
            const on = days[i % 7];
            return (
              <View
                key={i}
                style={{
                  width: `${100 / 7.6}%`, aspectRatio: 1.6, borderRadius: 6,
                  backgroundColor: on ? t.primary + (i < 21 ? 'AA' : '44') : t.card2,
                }}
              />
            );
          })}
        </View>
        <T style={{ fontSize: 11, color: t.faint, marginTop: 6 }}>Próximas 4 semanas con esta pauta (más intenso = pasado)</T>
      </Card>

      <PillButton
        label={saved ? '✓ Guardado' : 'Guardar cambios'}
        tone={saved ? 'soft' : 'primary'}
        onPress={() => {
          setSaved(true);
          setTimeout(() => router.back(), 600);
        }}
        style={{ marginTop: 18 }}
      />
    </Screen>
  );
}
