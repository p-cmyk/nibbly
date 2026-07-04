// Chat IA — session view. id "new" starts clean (with memory of past chats);
// any other id opens a stored conversation.

import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenBG } from '@/components/backgrounds';
import { Sticker } from '@/components/Sticker';
import { CornerButton, FONT, T } from '@/components/ui';
import { CHAT_SESSIONS, type ChatMsg } from '@/data/mock';
import { useBrand, useTheme } from '@/state/AppContext';

const SUGGESTIONS = [
  '¿Qué ceno hoy con lo que tengo?',
  '¿Voy bien con la proteína?',
  'Me duele la rodilla al correr',
  'Planifícame la semana que viene',
];

const CANNED_REPLY =
  'Buena pregunta 😊 Con tus datos de hoy (620 kcal restantes, entreno de fuerza a las 18:30) te propongo: salmón con aguacate y una tostada integral. ¿Te lo apunto en la franja de cena?';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const t = useTheme();
  const brand = useBrand();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);

  const session = CHAT_SESSIONS.find((s) => s.id === id);
  const [msgs, setMsgs] = useState<ChatMsg[]>(session?.mensajes ?? []);
  const [text, setText] = useState('');

  const send = (msg?: string) => {
    const content = (msg ?? text).trim();
    if (!content) return;
    setText('');
    setMsgs((m) => [...m, { role: 'user', text: content }]);
    setTimeout(() => {
      setMsgs((m) => [...m, { role: 'ai', text: CANNED_REPLY }]);
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 700);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 50);
  };

  return (
    <ScreenBG>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        {/* Header */}
        <View style={{ paddingTop: insets.top + 8, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <CornerButton glyph="‹" onPress={() => (router.canGoBack() ? router.back() : router.replace('/coach' as never))} />
          <View style={{ alignItems: 'center' }}>
            <T style={{ fontSize: 16, fontWeight: '900' }}>{session ? session.titulo : `Chat con ${brand.name}`}</T>
            <T style={{ fontSize: 11.5, color: t.dim }}>{session ? session.fecha : 'recuerda tus chats anteriores 🧠'}</T>
          </View>
          <CornerButton glyph="🎙" onPress={() => router.push('/voice')} />
        </View>

        <ScrollView
          ref={scrollRef}
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 20, gap: 10 }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}>
          {msgs.length === 0 && (
            <View style={{ alignItems: 'center', marginTop: 30 }}>
              <Sticker id={brand.mascot} size={84} />
              <T style={{ fontSize: 18, fontWeight: '900', marginTop: 14 }}>¿De qué hablamos hoy?</T>
              <T style={{ fontSize: 13, color: t.dim, textAlign: 'center', marginTop: 6, lineHeight: 19 }}>
                Comida, entrenos, dolores, sueño, dudas…{'\n'}Tengo tu contexto: plan, salud y objetivos.
              </T>
              <View style={{ marginTop: 20, gap: 8, width: '100%' }}>
                {SUGGESTIONS.map((s) => (
                  <Pressable
                    key={s}
                    onPress={() => send(s)}
                    style={{ backgroundColor: t.card, borderRadius: 16, borderWidth: 1, borderColor: t.border, padding: 13 }}>
                    <T style={{ fontSize: 14, fontWeight: '600' }}>💬 {s}</T>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {msgs.map((m, i) => (
            <View
              key={i}
              style={{
                maxWidth: '84%',
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                backgroundColor: m.role === 'user' ? t.primary : t.card,
                borderWidth: m.role === 'user' ? 0 : 1,
                borderColor: t.border,
                borderRadius: 20,
                borderBottomRightRadius: m.role === 'user' ? 6 : 20,
                borderBottomLeftRadius: m.role === 'user' ? 20 : 6,
                paddingVertical: 10, paddingHorizontal: 14,
              }}>
              <T style={{ color: m.role === 'user' ? t.onPrimary : t.text, fontSize: 14.5, lineHeight: 20 }}>{m.text}</T>
            </View>
          ))}
        </ScrollView>

        {/* Input bar */}
        <View
          style={{
            flexDirection: 'row', alignItems: 'center', gap: 8,
            paddingHorizontal: 14, paddingTop: 8, paddingBottom: Math.max(insets.bottom, 10),
            backgroundColor: t.tabBg, borderTopWidth: 1, borderColor: t.border,
          }}>
          <Pressable onPress={() => router.push('/camera')} hitSlop={8}>
            <T style={{ fontSize: 22 }}>📷</T>
          </Pressable>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder={`Escribe a ${brand.name}…`}
            placeholderTextColor={t.faint}
            style={{
              flex: 1, backgroundColor: t.card2, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 10,
              color: t.text, fontFamily: FONT, fontSize: 15, borderWidth: 1, borderColor: t.border,
            }}
            onSubmitEditing={() => send()}
            returnKeyType="send"
          />
          {text.trim() ? (
            <Pressable onPress={() => send()} style={{ backgroundColor: t.primary, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' }}>
              <T style={{ color: t.onPrimary, fontSize: 18, fontWeight: '900' }}>↑</T>
            </Pressable>
          ) : (
            <Pressable onPress={() => router.push('/voice')} style={{ backgroundColor: t.accent, width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' }}>
              <T style={{ fontSize: 18 }}>🎙️</T>
            </Pressable>
          )}
        </View>
      </KeyboardAvoidingView>
    </ScreenBG>
  );
}
