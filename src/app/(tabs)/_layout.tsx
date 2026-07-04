import { Tabs, useRouter } from 'expo-router';
import React from 'react';
import { ColorValue, Platform, Text, View } from 'react-native';

import { FONT } from '@/components/ui';
import { useTheme } from '@/state/AppContext';

function Icon({ glyph, color, focused }: { glyph: string; color: ColorValue; focused: boolean }) {
  return (
    <Text style={{ fontSize: focused ? 24 : 21, opacity: focused ? 1 : 0.75, color }}>{glyph}</Text>
  );
}

export default function TabsLayout() {
  const t = useTheme();
  const router = useRouter();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: t.tabActive,
        tabBarInactiveTintColor: t.tabInactive,
        tabBarStyle: {
          backgroundColor: t.tabBg,
          borderTopColor: t.border,
          height: Platform.OS === 'ios' ? 86 : 68,
          paddingTop: 6,
        },
        tabBarLabelStyle: { fontFamily: FONT, fontSize: 11, fontWeight: '700' },
      }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'Hoy', tabBarIcon: ({ color, focused }) => <Icon glyph="🏠" color={color} focused={focused} /> }}
      />
      <Tabs.Screen
        name="plan"
        options={{ title: 'Plan', tabBarIcon: ({ color, focused }) => <Icon glyph="📅" color={color} focused={focused} /> }}
      />
      <Tabs.Screen
        name="add"
        options={{
          title: '',
          tabBarIcon: () => (
            <View
              style={{
                width: 56, height: 56, borderRadius: 28, marginTop: -22,
                backgroundColor: t.primary, alignItems: 'center', justifyContent: 'center',
                borderWidth: 4, borderColor: t.tabBg,
                shadowColor: t.primary, shadowOpacity: 0.45, shadowRadius: 9, shadowOffset: { width: 0, height: 5 },
                elevation: 6,
              }}>
              <Text style={{ fontSize: 28, color: t.onPrimary, fontWeight: '700', marginTop: -2 }}>＋</Text>
            </View>
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push('/input');
          },
        }}
      />
      <Tabs.Screen
        name="coach"
        options={{ title: 'Coach', tabBarIcon: ({ color, focused }) => <Icon glyph="✨" color={color} focused={focused} /> }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ title: 'Perfil', tabBarIcon: ({ color, focused }) => <Icon glyph="🙂" color={color} focused={focused} /> }}
      />
    </Tabs>
  );
}
