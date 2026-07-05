// Plan semanal — swipeable full-day timeline. Each day mixes meals, water,
// workouts and supplements in one chronological view with type filters.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { Sticker } from '@/components/Sticker';
import { Card, Chip, MacroBar, T, Title } from '@/components/ui';
import {
  DAYS, PROFILE, SLOTS, SUPPLEMENTS, TODAY_INDEX, WATER_WEEK, WEEK_WORKOUTS,
  dayMacros, foodById, kcalAdvice, macrosFor, mealsOfDay, sportById, type Meal,
} from '@/data/mock';
import { useTheme } from '@/state/AppContext';

const SLOT_START: Record<string, string> = { desayuno: '07:00', media: '10:30', almuerzo: '13:30', merienda: '17:00', cena: '20:00' };
const MOMENT_HOUR: Record<string, string> = { Desayuno: '08:00', Cena: '20:30', 'Antes de dormir': '23:00', 'Post-entreno': '19:30' };

type Tipo = 'comida' | 'agua' | 'deporte' | 'supp';
type Entry =
  | { sort: number; hora: string; tipo: 'comida'; meal: Meal }
  | { sort: number; hora: string; tipo: 'deporte'; sportId: string; min: number; hecho: boolean }
  | { sort: number; hora: string; tipo: 'agua'; ml: number }
  | { sort: number; hora: string; tipo: 'supp'; suppId: string };

const hh = (s: string) => parseInt(s.slice(0, 2), 10) + parseInt(s.slice(3, 5), 10) / 60;

function dayEntries(day: number): Entry[] {
  const out: Entry[] = [];
  for (const m of mealsOfDay(day)) out.push({ sort: hh(SLOT_START[m.slot]), hora: SLOT_START[m.slot], tipo: 'comida', meal: m });
  for (const w of WEEK_WORKOUTS.filter((w) => w.day === day)) out.push({ sort: hh(w.hora), hora: w.hora, tipo: 'deporte', sportId: w.sportId, min: w.min, hecho: w.hecho });
  for (const s of SUPPLEMENTS.filter((s) => s.dias[day])) out.push({ sort: hh(MOMENT_HOUR[s.momento] ?? '12:00') + 0.05, hora: MOMENT_HOUR[s.momento] ?? '12:00', tipo: 'supp', suppId: s.id });
  out.push({ sort: 11.8, hora: '—', tipo: 'agua', ml: WATER_WEEK[day] });
  return out.sort((a, b) => a.sort - b.sort);
}

const TIPO_META: Record<Tipo, { label: string; emoji: string }> = {
  comida: { label: 'Comida', emoji: '🍽️' },
  agua: { label: 'Agua', emoji: '💧' },
  deporte: { label: 'Deporte', emoji: '🏃' },
  supp: { label: 'Suplementos', emoji: '💊' },
};

export default function PlanScreen() {
  const t = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { day: dayParam } = useLocalSearchParams<{ day?: string }>();
  const [day, setDay] = useState(TODAY_INDEX);
  const [filtro, setFiltro] = useState<Record<Tipo, boolean>>({ comida: true, agua: true, deporte: true, supp: true });
  const pagerRef = useRef<ScrollView>(null);
  const allOn = Object.values(filtro).every(Boolean);

  const goDay = (i: number) => {
    setDay(i);
    pagerRef.current?.scrollTo({ x: i * width, animated: true });
  };

  useEffect(() => {
    if (dayParam != null) {
      const d = parseInt(dayParam, 10);
      if (!Number.isNaN(d)) setTimeout(() => goDay(Math.max(0, Math.min(6, d))), 50);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dayParam]);

  const tipoColor: Record<Tipo, string> = { comida: t.food, agua: t.water, deporte: t.sport, supp: t.supp };

  const renderDay = (d: number) => {
    const totals = dayMacros(d);
    const advice = kcalAdvice(totals.kcal);
    const workout = WEEK_WORKOUTS.find((w) => w.day === d);
    const sport = workout ? sportById(workout.sportId) : undefined;
    const agua = WATER_WEEK[d];
    const aguaOk = agua >= PROFILE.objetivoAgua;
    const entries = dayEntries(d).filter((e) => filtro[e.tipo]);

    return (
      <View key={d} style={{ width, paddingHorizontal: 20 }}>
        {/* Objetivos del día */}
        <Card style={{ marginTop: 14 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <T style={{ fontSize: 16.5, fontWeight: '900' }}>🔥 {totals.kcal} / {PROFILE.objetivoKcal} kcal</T>
            <T style={{ fontSize: 12.5, fontWeight: '800', color: advice.tone === 'ok' ? t.success : advice.tone === 'down' ? t.warning : t.water }}>
              {totals.kcal > PROFILE.objetivoKcal ? `+${totals.kcal - PROFILE.objetivoKcal}` : `−${PROFILE.objetivoKcal - totals.kcal}`} kcal
            </T>
          </View>
          <View style={{ marginTop: 8 }}>
            <MacroBar prot={totals.prot} carb={totals.carb} grasa={totals.grasa} />
          </View>
          <T style={{ fontSize: 12.5, fontWeight: '800', marginTop: 8, color: advice.tone === 'ok' ? t.success : advice.tone === 'down' ? t.warning : t.water }}>
            {advice.txt}
          </T>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 10 }}>
            <View style={{ flex: 1, backgroundColor: (aguaOk ? t.success : t.water) + '1C', borderRadius: 12, padding: 8, alignItems: 'center' }}>
              <T style={{ fontSize: 11, color: t.dim, fontWeight: '700' }}>💧 AGUA · obj. 2,5 L</T>
              <T style={{ fontSize: 13.5, fontWeight: '900', color: aguaOk ? t.success : t.text }}>
                {aguaOk ? '✓ conseguido' : d > TODAY_INDEX ? 'pendiente' : `${(agua / 1000).toFixed(1).replace('.', ',')} L · faltan ${((PROFILE.objetivoAgua - agua) / 1000).toFixed(1).replace('.', ',')}`}
              </T>
            </View>
            <View style={{ flex: 1, backgroundColor: (workout?.hecho ? t.success : t.sport) + '1C', borderRadius: 12, padding: 8, alignItems: 'center' }}>
              <T style={{ fontSize: 11, color: t.dim, fontWeight: '700' }}>🏃 DEPORTE</T>
              <T style={{ fontSize: 13.5, fontWeight: '900', color: workout?.hecho ? t.success : t.text }}>
                {workout && sport ? (workout.hecho ? `✓ ${sport.nombre}` : `${sport.nombre} · ${workout.hora}`) : 'descanso 😌'}
              </T>
            </View>
          </View>
        </Card>

        {/* Timeline del día completo */}
        <View style={{ marginTop: 16 }}>
          {entries.map((e, i) => {
            const c = tipoColor[e.tipo];
            return (
              <View key={`${e.tipo}-${i}`} style={{ flexDirection: 'row' }}>
                {/* rail */}
                <View style={{ width: 50, alignItems: 'center' }}>
                  <T style={{ fontSize: 11, fontWeight: '800', color: t.dim }}>{e.hora}</T>
                  <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: c, marginTop: 3 }} />
                  {i < entries.length - 1 && <View style={{ flex: 1, width: 2, backgroundColor: t.border, marginTop: 2 }} />}
                </View>
                {/* card */}
                <View style={{ flex: 1, marginBottom: 12 }}>
                  {e.tipo === 'comida' && (() => {
                    const slot = SLOTS.find((s) => s.id === e.meal.slot)!;
                    const mm = macrosFor(e.meal.items);
                    return (
                      <Card style={{ borderLeftWidth: 3, borderLeftColor: c, paddingVertical: 12 }} onPress={() => router.push(`/meal/${e.meal.id}` as never)}>
                        <T style={{ fontSize: 11, color: t.dim, fontWeight: '800' }}>{slot.icon} {slot.nombre.toUpperCase()} · franja {slot.franja} {e.meal.hecho ? ' · ✓' : ''}</T>
                        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 3 }}>
                          <View style={{ flex: 1 }}>
                            <T style={{ fontSize: 15.5, fontWeight: '800' }}>{e.meal.titulo}</T>
                            <T style={{ fontSize: 12, color: t.dim, marginTop: 1 }}>{mm.kcal} kcal · P{mm.prot} C{mm.carb} G{mm.grasa}</T>
                          </View>
                          <View style={{ flexDirection: 'row' }}>
                            {e.meal.items.slice(0, 3).map((it, j) => (
                              <View key={it.foodId} style={{ marginLeft: j === 0 ? 0 : -14 }}>
                                <Sticker id={foodById(it.foodId)?.sticker ?? 'estrella'} size={26} />
                              </View>
                            ))}
                          </View>
                        </View>
                      </Card>
                    );
                  })()}
                  {e.tipo === 'deporte' && (() => {
                    const s = sportById(e.sportId)!;
                    return (
                      <Card style={{ borderLeftWidth: 3, borderLeftColor: c, paddingVertical: 12 }} onPress={() => router.push(`/sportdetail/${s.id}` as never)}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                          <Sticker id={s.sticker} size={30} />
                          <View style={{ flex: 1 }}>
                            <T style={{ fontSize: 15, fontWeight: '800' }}>{s.nombre} · {e.min} min</T>
                            <T style={{ fontSize: 12, color: t.dim }}>≈ {Math.round((s.kcalHora * e.min) / 60)} kcal</T>
                          </View>
                          <T style={{ fontSize: 12.5, fontWeight: '900', color: e.hecho ? t.success : t.faint }}>{e.hecho ? '✓ hecho' : 'pendiente'}</T>
                        </View>
                      </Card>
                    );
                  })()}
                  {e.tipo === 'agua' && (
                    <Card style={{ borderLeftWidth: 3, borderLeftColor: c, paddingVertical: 10 }} onPress={() => router.push('/water')}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                        <T style={{ fontSize: 20 }}>💧</T>
                        <View style={{ flex: 1 }}>
                          <T style={{ fontSize: 13.5, fontWeight: '800' }}>Hidratación repartida en el día</T>
                          <View style={{ height: 7, backgroundColor: t.border, borderRadius: 4, marginTop: 5 }}>
                            <View style={{ width: `${Math.min(100, (e.ml / PROFILE.objetivoAgua) * 100)}%`, height: 7, borderRadius: 4, backgroundColor: t.water }} />
                          </View>
                        </View>
                        <T style={{ fontSize: 12.5, fontWeight: '900', color: t.water }}>{(e.ml / 1000).toFixed(1).replace('.', ',')} L</T>
                      </View>
                    </Card>
                  )}
                  {e.tipo === 'supp' && (() => {
                    const s = SUPPLEMENTS.find((x) => x.id === e.suppId)!;
                    return (
                      <Pressable onPress={() => router.push(`/suppdetail/${s.id}` as never)}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: t.card2, borderRadius: 14, borderLeftWidth: 3, borderLeftColor: c, paddingVertical: 8, paddingHorizontal: 12 }}>
                          <Sticker id={s.sticker} size={22} plate={false} />
                          <T style={{ flex: 1, fontSize: 13.5, fontWeight: '700' }}>{s.nombre} · {s.dosis}</T>
                          <T style={{ fontSize: 11.5, color: t.dim }}>{s.momento}</T>
                        </View>
                      </Pressable>
                    );
                  })()}
                </View>
              </View>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <ScreenBG>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingTop: insets.top + 14, paddingHorizontal: 20 }}>
          <Title>Plan semanal 📅</Title>
          <T style={{ color: t.dim, fontSize: 14, marginTop: 3 }}>
            Tu día completo por franjas. Desliza ↔ para cambiar de día.
          </T>
        </View>

        {/* Day selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, gap: 8, marginTop: 14 }}>
          {DAYS.map((d, i) => {
            const active = day === i;
            const isToday = i === TODAY_INDEX;
            return (
              <Pressable
                key={d}
                onPress={() => goDay(i)}
                style={{
                  width: 52, paddingVertical: 9, borderRadius: 18, alignItems: 'center',
                  backgroundColor: active ? t.primary : t.card,
                  borderWidth: 1.5, borderColor: active ? t.primary : isToday ? t.primary + '88' : t.border,
                }}>
                <T style={{ fontSize: 13, fontWeight: '800', color: active ? t.onPrimary : t.text }}>{d}</T>
                <T style={{ fontSize: 10.5, color: active ? t.onPrimary : t.dim }}>{isToday ? 'hoy' : `${dayMacros(i).kcal}`}</T>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Type filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 20, marginTop: 10 }}>
          <Chip label="✨ Todo" active={allOn} onPress={() => setFiltro({ comida: true, agua: true, deporte: true, supp: true })} />
          {(Object.keys(TIPO_META) as Tipo[]).map((k) => (
            <Chip
              key={k}
              label={`${TIPO_META[k].emoji} ${TIPO_META[k].label}`}
              active={!allOn && filtro[k]}
              color={tipoColor[k]}
              onPress={() => {
                if (allOn) setFiltro({ comida: false, agua: false, deporte: false, supp: false, [k]: true } as Record<Tipo, boolean>);
                else setFiltro((f) => ({ ...f, [k]: !f[k] }));
              }}
            />
          ))}
        </ScrollView>

        {/* Day pager */}
        <ScrollView
          ref={pagerRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          contentOffset={{ x: TODAY_INDEX * width, y: 0 }}
          onMomentumScrollEnd={(ev) => setDay(Math.round(ev.nativeEvent.contentOffset.x / width))}>
          {DAYS.map((_, i) => renderDay(i))}
        </ScrollView>

        <T style={{ fontSize: 12, color: t.faint, textAlign: 'center', marginTop: 4, lineHeight: 17, paddingHorizontal: 30 }}>
          Franjas flexibles, no horas rígidas. La IA las mueve según tu agenda y tu sueño.
        </T>
      </ScrollView>
    </ScreenBG>
  );
}
