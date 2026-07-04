// Brand identities — 4 complete alternatives, switchable from the debug panel.
// Each brand carries its own mascot sticker, palette pair, default theme and voice.

import type { ThemeId } from '@/theme/themes';

export type BrandId = 'nibbly' | 'momo' | 'yuzu' | 'kero';

export type Brand = {
  id: BrandId;
  name: string;
  tagline: string;
  mascot: string; // sticker id
  defaultTheme: ThemeId;
  c1: string;
  c2: string;
  voice: string;
  story: string;
};

export const BRANDS: Record<BrandId, Brand> = {
  nibbly: {
    id: 'nibbly',
    name: 'Nibbly',
    tagline: 'Tu salud, a mordisquitos',
    mascot: 'nibbly',
    defaultTheme: 'peach',
    c1: '#FF8FA3',
    c2: '#79D7C1',
    voice: 'Cercana, juguetona y motivadora. Habla de "mordisquitos" de progreso.',
    story:
      'Nibbly es una bolita glotona que aprendió que los grandes cambios se consiguen a mordisquitos. ' +
      'Cada comida registrada, cada vaso de agua y cada paseo es un mordisquito más hacia tu objetivo.',
  },
  momo: {
    id: 'momo',
    name: 'Momo',
    tagline: 'Dulce equilibrio, cada día',
    mascot: 'momo',
    defaultTheme: 'aurora',
    c1: '#FF70A6',
    c2: '#FFD670',
    voice: 'Suave, serena y cariñosa. Transmite calma y autocuidado sin culpa.',
    story:
      'Momo es un melocotón zen. Cree que cuidarse no va de prohibir, sino de equilibrar: ' +
      'un poco de todo, con cariño y sin agobios. Su mundo es pastel, cálido y tranquilo.',
  },
  yuzu: {
    id: 'yuzu',
    name: 'Yuzu',
    tagline: 'Energía fresca para tu día a día',
    mascot: 'yuzu',
    defaultTheme: 'matcha',
    c1: '#A5CC3E',
    c2: '#F4B860',
    voice: 'Enérgica, directa y optimista. Te empuja a moverte y celebrar cada logro.',
    story:
      'Yuzu es un cítrico japonés cargado de chispa. Convierte los datos de tu salud en energía: ' +
      'retos frescos, rachas y pegatinas que te mantienen en movimiento.',
  },
  kero: {
    id: 'kero',
    name: 'Kero',
    tagline: 'Un salto a tu mejor versión',
    mascot: 'kero',
    defaultTheme: 'sky',
    c1: '#5FB6E8',
    c2: '#8FD08E',
    voice: 'Simpática y constante. Kero avanza a saltos: pequeños, pero todos los días.',
    story:
      'Kero es una ranita de estanque que domina el arte del agua y del salto perfecto. ' +
      'Su especialidad: recordarte beber agua y convertir tu constancia en una colección de nenúfares.',
  },
};

export const BRAND_LIST: Brand[] = Object.values(BRANDS);
