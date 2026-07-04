// Hand-drawn SVG sticker library — bold comic outlines, kawaii faces.
// Visual reference: collectible stamp/sticker sets (Super Mario 3D World).
// Every food, supplement and sport in the app maps to one of these ids.

import React from 'react';
import { View, ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';

const OUT = '#3A2E2A'; // universal outline color
const SW = 5; // stroke width

// Kawaii face: two eyes + small smile, reused by most stickers
function Face({ x = 50, y = 55, s = 1, blush = '#FF9EAF' }: { x?: number; y?: number; s?: number; blush?: string }) {
  return (
    <G>
      <Circle cx={x - 10 * s} cy={y} r={3.2 * s} fill={OUT} />
      <Circle cx={x + 10 * s} cy={y} r={3.2 * s} fill={OUT} />
      <Path d={`M ${x - 4 * s} ${y + 6 * s} Q ${x} ${y + 10 * s} ${x + 4 * s} ${y + 6 * s}`} stroke={OUT} strokeWidth={2.5 * s} strokeLinecap="round" fill="none" />
      <Ellipse cx={x - 16 * s} cy={y + 5 * s} rx={4 * s} ry={2.5 * s} fill={blush} opacity={0.7} />
      <Ellipse cx={x + 16 * s} cy={y + 5 * s} rx={4 * s} ry={2.5 * s} fill={blush} opacity={0.7} />
    </G>
  );
}

const ART: Record<string, React.ReactNode> = {
  manzana: (
    <G>
      <Path d="M50 30 Q48 18 40 14" stroke={OUT} strokeWidth={SW} fill="none" strokeLinecap="round" />
      <Path d="M52 24 Q64 12 72 20 Q66 30 54 28 Z" fill="#8FC97E" stroke={OUT} strokeWidth={4} />
      <Path d="M30 34 Q50 22 70 34 Q84 44 78 64 Q72 84 50 86 Q28 84 22 64 Q16 44 30 34 Z" fill="#FF7B8A" stroke={OUT} strokeWidth={SW} />
      <Path d="M32 42 Q28 50 30 58" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.7} />
      <Face y={60} />
    </G>
  ),
  platano: (
    <G>
      <Path d="M24 30 Q20 62 44 76 Q68 88 82 66 Q84 60 78 60 Q60 74 44 62 Q30 50 34 32 Q34 26 28 26 Q24 26 24 30 Z" fill="#FFD96B" stroke={OUT} strokeWidth={SW} />
      <Rect x={24} y={22} width={10} height={8} rx={3} fill="#B08A4F" stroke={OUT} strokeWidth={3.5} />
      <Face x={58} y={64} s={0.8} />
    </G>
  ),
  brocoli: (
    <G>
      <Rect x={44} y={54} width={12} height={26} rx={5} fill="#C9E8A8" stroke={OUT} strokeWidth={SW} />
      <Circle cx={34} cy={42} r={16} fill="#6FAF5F" stroke={OUT} strokeWidth={SW} />
      <Circle cx={66} cy={42} r={16} fill="#6FAF5F" stroke={OUT} strokeWidth={SW} />
      <Circle cx={50} cy={30} r={17} fill="#7FBF6E" stroke={OUT} strokeWidth={SW} />
      <Face x={50} y={42} s={0.85} />
    </G>
  ),
  zanahoria: (
    <G>
      <Path d="M40 12 Q50 2 52 16 Q60 4 62 18 Q72 10 66 24 L54 30 L44 26 Z" fill="#8FC97E" stroke={OUT} strokeWidth={4} />
      <Path d="M44 28 Q64 34 60 52 Q54 76 48 86 Q44 76 36 52 Q32 34 44 28 Z" fill="#FF9B54" stroke={OUT} strokeWidth={SW} />
      <Line x1={44} y1={44} x2={54} y2={46} stroke={OUT} strokeWidth={3} strokeLinecap="round" />
      <Line x1={42} y1={58} x2={52} y2={60} stroke={OUT} strokeWidth={3} strokeLinecap="round" />
      <Face x={48} y={40} s={0.65} />
    </G>
  ),
  pollo: (
    <G>
      <Ellipse cx={46} cy={48} rx={30} ry={24} fill="#F5E3C8" stroke={OUT} strokeWidth={SW} />
      <Path d="M70 40 Q88 32 90 44 Q90 54 74 54" fill="#F5E3C8" stroke={OUT} strokeWidth={SW} />
      <Rect x={84} y={40} width={12} height={10} rx={5} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
      <Face x={42} y={46} s={0.9} blush="#F5B860" />
    </G>
  ),
  pescado: (
    <G>
      <Path d="M18 50 Q38 26 62 30 Q84 34 84 50 Q84 66 62 70 Q38 74 18 50 Z" fill="#FF9E8F" stroke={OUT} strokeWidth={SW} />
      <Path d="M78 42 L94 30 L90 50 L94 70 L78 58" fill="#FFB8A8" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      <Path d="M46 34 Q54 44 46 66" stroke={OUT} strokeWidth={3} fill="none" opacity={0.5} />
      <Circle cx={32} cy={46} r={3.5} fill={OUT} />
      <Path d="M26 56 Q30 59 34 56" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" fill="none" />
    </G>
  ),
  huevo: (
    <G>
      <Path d="M50 12 Q74 34 74 58 Q74 82 50 84 Q26 82 26 58 Q26 34 50 12 Z" fill="#FFFDF5" stroke={OUT} strokeWidth={SW} />
      <Circle cx={50} cy={56} r={16} fill="#FFC94A" stroke={OUT} strokeWidth={4} />
      <Face x={50} y={54} s={0.7} />
    </G>
  ),
  leche: (
    <G>
      <Path d="M36 26 L64 26 L64 34 L70 46 L70 82 Q70 86 66 86 L34 86 Q30 86 30 82 L30 46 L36 34 Z" fill="#F2F7FF" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Rect x={36} y={18} width={28} height={10} rx={3} fill="#8FB8E8" stroke={OUT} strokeWidth={4} />
      <Path d="M30 56 L70 56" stroke="#8FB8E8" strokeWidth={4} />
      <Face x={50} y={68} s={0.7} blush="#A8CCF0" />
    </G>
  ),
  queso: (
    <G>
      <Path d="M16 62 L84 40 L84 74 Q84 78 80 78 L20 78 Q16 78 16 74 Z" fill="#FFD96B" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Circle cx={40} cy={64} r={5} fill="#F0B94A" stroke={OUT} strokeWidth={3} />
      <Circle cx={62} cy={58} r={4} fill="#F0B94A" stroke={OUT} strokeWidth={3} />
      <Circle cx={70} cy={70} r={3.5} fill="#F0B94A" stroke={OUT} strokeWidth={3} />
      <Face x={34} y={70} s={0.55} blush="#F0B94A" />
    </G>
  ),
  pan: (
    <G>
      <Path d="M20 52 Q20 32 50 32 Q80 32 80 52 L80 70 Q80 76 74 76 L26 76 Q20 76 20 70 Z" fill="#E8B87A" stroke={OUT} strokeWidth={SW} />
      <Path d="M36 40 Q34 48 38 54 M50 38 Q48 46 52 52 M64 40 Q62 48 66 54" stroke="#B08A4F" strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <Face x={50} y={64} s={0.7} blush="#D89B5E" />
    </G>
  ),
  arroz: (
    <G>
      <Path d="M20 48 Q20 44 26 44 L74 44 Q80 44 80 48 Q80 70 66 80 L34 80 Q20 70 20 48 Z" fill="#7FB8CE" stroke={OUT} strokeWidth={SW} />
      <Path d="M28 44 Q30 30 42 26 Q40 36 48 32 Q46 40 58 34 Q56 42 66 40 Q72 40 72 44" fill="#FFFDF5" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      <Face x={50} y={62} s={0.75} blush="#A8D4E8" />
    </G>
  ),
  aguacate: (
    <G>
      <Path d="M50 14 Q66 30 72 50 Q78 74 50 84 Q22 74 28 50 Q34 30 50 14 Z" fill="#8FBF6E" stroke={OUT} strokeWidth={SW} />
      <Path d="M50 24 Q62 36 66 52 Q70 70 50 76 Q30 70 34 52 Q38 36 50 24 Z" fill="#D9E8A8" />
      <Circle cx={50} cy={58} r={13} fill="#B08A4F" stroke={OUT} strokeWidth={4} />
      <Face x={50} y={56} s={0.6} blush="#8FA85E" />
    </G>
  ),
  fresa: (
    <G>
      <Path d="M34 26 Q26 14 38 18 Q36 8 46 16 Q50 6 54 16 Q64 8 62 18 Q74 14 66 26 Z" fill="#8FC97E" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M32 28 Q50 20 68 28 Q78 42 62 68 Q54 80 50 82 Q46 80 38 68 Q22 42 32 28 Z" fill="#FF6B81" stroke={OUT} strokeWidth={SW} />
      <Circle cx={40} cy={44} r={2} fill="#FFE3A8" />
      <Circle cx={58} cy={42} r={2} fill="#FFE3A8" />
      <Circle cx={48} cy={54} r={2} fill="#FFE3A8" />
      <Circle cx={58} cy={60} r={2} fill="#FFE3A8" />
      <Circle cx={40} cy={60} r={2} fill="#FFE3A8" />
      <Face x={49} y={44} s={0.6} blush="#FF9EAF" />
    </G>
  ),
  cafe: (
    <G>
      <Path d="M26 40 L70 40 L68 74 Q68 82 58 82 L38 82 Q28 82 28 74 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={SW} />
      <Path d="M70 46 Q84 46 82 56 Q80 66 66 64" fill="none" stroke={OUT} strokeWidth={SW} />
      <Path d="M30 48 L66 48" stroke="#B08A4F" strokeWidth={5} />
      <Path d="M40 30 Q38 24 42 18 M52 32 Q50 26 54 20" stroke={OUT} strokeWidth={3.5} strokeLinecap="round" fill="none" opacity={0.6} />
      <Face x={48} y={62} s={0.7} blush="#D8B08A" />
    </G>
  ),
  agua: (
    <G>
      <Path d="M50 10 Q72 42 72 60 Q72 82 50 84 Q28 82 28 60 Q28 42 50 10 Z" fill="#7FCBEF" stroke={OUT} strokeWidth={SW} />
      <Path d="M38 56 Q34 64 38 70" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} />
      <Face x={52} y={58} s={0.8} blush="#5FA8D8" />
    </G>
  ),
  omega3: (
    <G>
      <Ellipse cx={50} cy={50} rx={34} ry={22} fill="#FFD96B" stroke={OUT} strokeWidth={SW} transform="rotate(-20 50 50)" />
      <Path d="M36 58 Q30 48 38 38" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.8} />
      <Face x={54} y={50} s={0.7} blush="#F0B94A" />
    </G>
  ),
  calcio: (
    <G>
      <Rect x={22} y={38} width={56} height={24} rx={12} fill="#EFF6FF" stroke={OUT} strokeWidth={SW} />
      <Path d="M50 38 L50 62" stroke={OUT} strokeWidth={4} />
      <Path d="M28 44 Q26 50 28 56" stroke="#8FB8E8" strokeWidth={4} strokeLinecap="round" fill="none" />
      <Face x={62} y={50} s={0.55} blush="#A8CCF0" />
    </G>
  ),
  magnesio: (
    <G>
      <Circle cx={50} cy={50} r={26} fill="#C9AFF0" stroke={OUT} strokeWidth={SW} />
      <Path d="M38 40 Q34 48 38 58" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} />
      <Path d="M60 24 L64 16 M70 32 L78 28 M72 44 L80 44" stroke={OUT} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
      <Face x={52} y={52} s={0.75} blush="#A88FD8" />
    </G>
  ),
  vitd: (
    <G>
      <Circle cx={50} cy={50} r={20} fill="#FFD96B" stroke={OUT} strokeWidth={SW} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <Line key={a} x1={50 + 28 * Math.cos((a * Math.PI) / 180)} y1={50 + 28 * Math.sin((a * Math.PI) / 180)} x2={50 + 36 * Math.cos((a * Math.PI) / 180)} y2={50 + 36 * Math.sin((a * Math.PI) / 180)} stroke={OUT} strokeWidth={4.5} strokeLinecap="round" />
      ))}
      <Face x={50} y={50} s={0.7} blush="#F0B94A" />
    </G>
  ),
  creatina: (
    <G>
      <Path d="M32 30 L68 30 L64 22 L36 22 Z" fill="#6EC3F0" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <Path d="M30 30 L70 30 L74 78 Q74 84 68 84 L32 84 Q26 84 26 78 Z" fill="#EFF6FF" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Path d="M34 48 L66 48 M34 60 L66 60" stroke="#6EC3F0" strokeWidth={3.5} />
      <Face x={50} y={70} s={0.6} blush="#A8D4E8" />
    </G>
  ),
  pesa: (
    <G>
      <Rect x={12} y={36} width={14} height={28} rx={5} fill="#8B9DFF" stroke={OUT} strokeWidth={SW} />
      <Rect x={74} y={36} width={14} height={28} rx={5} fill="#8B9DFF" stroke={OUT} strokeWidth={SW} />
      <Rect x={22} y={30} width={12} height={40} rx={5} fill="#A8B5FF" stroke={OUT} strokeWidth={SW} />
      <Rect x={66} y={30} width={12} height={40} rx={5} fill="#A8B5FF" stroke={OUT} strokeWidth={SW} />
      <Rect x={34} y={44} width={32} height={12} rx={6} fill="#D0D6FF" stroke={OUT} strokeWidth={SW} />
      <Face x={50} y={24} s={0.55} />
    </G>
  ),
  zapatilla: (
    <G>
      <Path d="M18 62 Q18 46 34 44 Q46 42 54 36 Q60 32 64 38 Q70 48 82 50 Q88 52 88 60 L88 66 Q88 70 84 70 L22 70 Q18 70 18 62 Z" fill="#FF8FA3" stroke={OUT} strokeWidth={SW} />
      <Path d="M18 70 L88 70 L88 76 Q88 80 84 80 L22 80 Q18 80 18 76 Z" fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
      <Path d="M50 42 L56 50 M58 38 L64 46" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" />
      <Path d="M34 52 Q40 56 48 54" stroke={OUT} strokeWidth={3} strokeLinecap="round" fill="none" />
    </G>
  ),
  bici: (
    <G>
      <Circle cx={28} cy={62} r={16} fill="none" stroke={OUT} strokeWidth={SW} />
      <Circle cx={72} cy={62} r={16} fill="none" stroke={OUT} strokeWidth={SW} />
      <Circle cx={28} cy={62} r={5} fill="#79D7C1" stroke={OUT} strokeWidth={3} />
      <Circle cx={72} cy={62} r={5} fill="#79D7C1" stroke={OUT} strokeWidth={3} />
      <Path d="M28 62 L44 38 L64 38 L72 62 M44 38 L52 62 L28 62 M52 62 L64 38" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinejoin="round" />
      <Path d="M40 32 L50 32 M62 32 L70 38" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" />
    </G>
  ),
  golf: (
    <G>
      <Circle cx={40} cy={40} r={20} fill="#FFFFFF" stroke={OUT} strokeWidth={SW} />
      <Circle cx={34} cy={34} r={2} fill="#D0D0D0" />
      <Circle cx={44} cy={32} r={2} fill="#D0D0D0" />
      <Circle cx={38} cy={44} r={2} fill="#D0D0D0" />
      <Circle cx={48} cy={42} r={2} fill="#D0D0D0" />
      <Path d="M70 20 L70 78" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" />
      <Path d="M70 20 L88 28 L70 36 Z" fill="#FF6B81" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <Ellipse cx={60} cy={80} rx={26} ry={6} fill="#8FC97E" stroke={OUT} strokeWidth={4} />
      <Face x={38} y={40} s={0.55} />
    </G>
  ),
  futbol: (
    <G>
      <Circle cx={50} cy={50} r={32} fill="#FFFFFF" stroke={OUT} strokeWidth={SW} />
      <Path d="M50 34 L63 44 L58 60 L42 60 L37 44 Z" fill={OUT} />
      <Path d="M50 18 L50 34 M63 44 L78 38 M58 60 L66 74 M42 60 L34 74 M37 44 L22 38" stroke={OUT} strokeWidth={4} />
    </G>
  ),
  natacion: (
    <G>
      <Path d="M14 62 Q26 54 38 62 Q50 70 62 62 Q74 54 86 62" stroke="#5FB6E8" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Path d="M14 76 Q26 68 38 76 Q50 84 62 76 Q74 68 86 76" stroke="#7FCBEF" strokeWidth={6} fill="none" strokeLinecap="round" />
      <Circle cx={50} cy={34} r={14} fill="#F5D0A8" stroke={OUT} strokeWidth={SW} />
      <Path d="M36 30 Q34 18 50 20 Q66 18 64 30" fill="#FF8FA3" stroke={OUT} strokeWidth={4} />
      <Path d="M22 48 Q36 40 48 48" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" fill="none" />
      <Face x={50} y={36} s={0.55} />
    </G>
  ),
  corazon: (
    <G>
      <Path d="M50 82 Q18 60 16 38 Q16 20 32 20 Q44 20 50 32 Q56 20 68 20 Q84 20 84 38 Q82 60 50 82 Z" fill="#FF6B81" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Path d="M28 34 Q26 42 30 48" stroke="#FFFFFF" strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.8} />
      <Face x={50} y={46} s={0.85} blush="#FF9EAF" />
    </G>
  ),
  estrella: (
    <G>
      <Path d="M50 10 L61 36 L89 38 L67 56 L74 84 L50 68 L26 84 L33 56 L11 38 L39 36 Z" fill="#FFD96B" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <Face x={50} y={50} s={0.8} blush="#F0B94A" />
    </G>
  ),
  nibbly: (
    <G>
      <Path d="M50 16 Q78 16 82 44 Q84 68 68 78 Q50 88 32 78 Q16 68 18 44 Q22 16 50 16 Z" fill="#FF9EAF" stroke={OUT} strokeWidth={SW} />
      <Path d="M30 22 Q26 10 36 14 M70 22 Q74 10 64 14" stroke={OUT} strokeWidth={4} fill="#FF9EAF" strokeLinecap="round" />
      <Circle cx={38} cy={48} r={4} fill={OUT} />
      <Circle cx={62} cy={48} r={4} fill={OUT} />
      <Path d="M42 58 Q50 66 58 58" stroke={OUT} strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <Rect x={46} y={58} width={8} height={9} rx={2} fill="#FFFFFF" stroke={OUT} strokeWidth={2.5} />
      <Ellipse cx={28} cy={56} rx={5} ry={3} fill="#FF6B81" opacity={0.8} />
      <Ellipse cx={72} cy={56} rx={5} ry={3} fill="#FF6B81" opacity={0.8} />
    </G>
  ),
  momo: (
    <G>
      <Path d="M50 26 Q78 26 80 52 Q80 76 50 82 Q20 76 20 52 Q22 26 50 26 Z" fill="#FFB3C6" stroke={OUT} strokeWidth={SW} />
      <Path d="M50 30 Q46 20 38 16" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      <Path d="M40 18 Q52 8 58 20 Q50 26 42 22 Z" fill="#8FC97E" stroke={OUT} strokeWidth={4} />
      <Path d="M50 32 Q50 56 50 78" stroke="#F08AAE" strokeWidth={3.5} opacity={0.6} />
      <Face x={50} y={56} s={0.9} />
    </G>
  ),
  yuzu: (
    <G>
      <Circle cx={50} cy={54} r={30} fill="#FFE06B" stroke={OUT} strokeWidth={SW} />
      <Path d="M50 24 Q48 16 42 12 M50 24 Q56 18 64 18" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
      <Path d="M60 14 Q72 10 70 22 Q62 24 58 20 Z" fill="#8FC97E" stroke={OUT} strokeWidth={4} />
      <Path d="M32 44 Q28 52 30 60" stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.8} />
      <Face x={52} y={56} s={0.85} blush="#F0B94A" />
    </G>
  ),
  kero: (
    <G>
      <Circle cx={34} cy={26} r={11} fill="#8FD08E" stroke={OUT} strokeWidth={SW} />
      <Circle cx={66} cy={26} r={11} fill="#8FD08E" stroke={OUT} strokeWidth={SW} />
      <Circle cx={34} cy={26} r={4} fill={OUT} />
      <Circle cx={66} cy={26} r={4} fill={OUT} />
      <Path d="M50 22 Q76 22 80 48 Q82 70 66 78 Q50 86 34 78 Q18 70 20 48 Q24 22 50 22 Z" fill="#8FD08E" stroke={OUT} strokeWidth={SW} />
      <Path d="M40 56 Q50 66 60 56" stroke={OUT} strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <Ellipse cx={30} cy={54} rx={5} ry={3} fill="#FF9EAF" opacity={0.8} />
      <Ellipse cx={70} cy={54} rx={5} ry={3} fill="#FF9EAF" opacity={0.8} />
      <Ellipse cx={50} cy={72} rx={12} ry={6} fill="#D9E8A8" opacity={0.9} />
    </G>
  ),
};

export const STICKER_IDS = Object.keys(ART);

export function StickerArt({ id, size = 64 }: { id: string; size?: number }) {
  const art = ART[id] ?? ART.estrella;
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {art}
    </Svg>
  );
}

// Deterministic small rotation per sticker id, so plates feel hand-placed
function rotFor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 997;
  return `${(h % 9) - 4}deg`;
}

/** Sticker on a white die-cut plate — the collectible look used across the app. */
export function Sticker({
  id,
  size = 64,
  plate = true,
  locked = false,
  style,
}: {
  id: string;
  size?: number;
  plate?: boolean;
  locked?: boolean;
  style?: ViewStyle;
}) {
  if (!plate) return <StickerArt id={id} size={size} />;
  return (
    <View
      style={[
        {
          width: size + 18,
          height: size + 18,
          borderRadius: (size + 18) * 0.28,
          backgroundColor: locked ? '#E8E2DC' : '#FFFFFF',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 2.5,
          borderColor: locked ? '#D5CCC4' : '#F0E4DA',
          shadowColor: '#000',
          shadowOpacity: 0.12,
          shadowRadius: 5,
          shadowOffset: { width: 0, height: 3 },
          elevation: 3,
          transform: [{ rotate: rotFor(id) }],
          opacity: locked ? 0.55 : 1,
        },
        style,
      ]}>
      <View style={{ opacity: locked ? 0.35 : 1 }}>
        <StickerArt id={id} size={size} />
      </View>
    </View>
  );
}
