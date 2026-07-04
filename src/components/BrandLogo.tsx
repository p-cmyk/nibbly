// Brand lockup: mascot sticker + wordmark, driven by the active brand identity.

import React from 'react';
import { View } from 'react-native';

import { Sticker } from '@/components/Sticker';
import { T } from '@/components/ui';
import { useBrand, useTheme } from '@/state/AppContext';

export function BrandLogo({ size = 34, tagline = false }: { size?: number; tagline?: boolean }) {
  const brand = useBrand();
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
      <Sticker id={brand.mascot} size={size} plate={false} />
      <View>
        <T style={{ fontSize: size * 0.72, fontWeight: '900', letterSpacing: -0.8 }}>
          {brand.name}
          <T style={{ color: t.primary }}>.</T>
        </T>
        {tagline && <T style={{ fontSize: 12, color: t.dim, marginTop: -2 }}>{brand.tagline}</T>}
      </View>
    </View>
  );
}
