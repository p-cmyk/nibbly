// Álbum de pegatinas — collectible sticker album, Mario-3D-World-style.

import React, { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { Card, Chip, ProgressRing, Screen, T } from '@/components/ui';
import { STICKER_CATALOG } from '@/data/mock';
import { useApp, useTheme } from '@/state/AppContext';

const RARITIES = ['todas', 'común', 'rara', 'dorada'] as const;

export default function StickersScreen() {
  const t = useTheme();
  const { collected, collect } = useApp();
  const [filter, setFilter] = useState<(typeof RARITIES)[number]>('todas');
  const [last, setLast] = useState<string | null>(null);

  const list = STICKER_CATALOG.filter((s) => filter === 'todas' || s.rareza === filter);
  const pct = collected.size / STICKER_CATALOG.length;

  return (
    <Screen title="Pegatinas 🌟" subtitle="Colecciónalas cumpliendo hábitos. Como las de los videojuegos, pero de tu vida real.">
      <Card style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <ProgressRing
          progress={pct}
          size={84}
          stroke={10}
          color={t.warning}
          center={<T style={{ fontSize: 16, fontWeight: '900' }}>{collected.size}/{STICKER_CATALOG.length}</T>}
        />
        <View style={{ flex: 1 }}>
          <T style={{ fontSize: 16, fontWeight: '900' }}>Tu colección</T>
          <T style={{ fontSize: 12.5, color: t.dim, marginTop: 3, lineHeight: 18 }}>
            Las doradas solo se consiguen con rachas largas. En la demo: toca una pegatina bloqueada para desbloquearla ✨
          </T>
        </View>
      </Card>

      <View style={{ flexDirection: 'row', marginTop: 14, marginBottom: 6 }}>
        {RARITIES.map((r) => (
          <Chip key={r} label={r === 'todas' ? '✨ Todas' : r === 'común' ? '⚪ Comunes' : r === 'rara' ? '🔵 Raras' : '🟡 Doradas'} active={filter === r} onPress={() => setFilter(r)} />
        ))}
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
        {list.map((s) => {
          const owned = collected.has(s.id);
          return (
            <Pressable
              key={s.id}
              onPress={() => { if (!owned) { collect(s.id); setLast(s.id); } }}
              style={{ width: '22.7%', alignItems: 'center' }}>
              <Sticker id={s.id} size={54} locked={!owned} />
              <T style={{ fontSize: 10.5, fontWeight: '800', marginTop: 5, textAlign: 'center' }} numberOfLines={1}>
                {owned ? s.nombre : '???'}
              </T>
              <T style={{ fontSize: 9, color: s.rareza === 'dorada' ? t.warning : s.rareza === 'rara' ? t.water : t.faint, fontWeight: '800' }}>
                {s.rareza.toUpperCase()}
              </T>
            </Pressable>
          );
        })}
      </View>

      {last && (
        <Card style={{ marginTop: 16, backgroundColor: t.warning + '1E', borderColor: t.warning + '66' }}>
          <T style={{ fontSize: 14, fontWeight: '900' }}>🎉 ¡Nueva pegatina!</T>
          <T style={{ fontSize: 12.5, color: t.dim, marginTop: 3 }}>
            «{STICKER_CATALOG.find((s) => s.id === last)?.nombre}» — se consigue así: {STICKER_CATALOG.find((s) => s.id === last)?.como.toLowerCase()}.
          </T>
        </Card>
      )}
    </Screen>
  );
}
