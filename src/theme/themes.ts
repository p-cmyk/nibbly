// Nibbly design system — theme definitions.
// Every screen consumes these tokens via useTheme(); never hardcode colors in screens.

export type ThemeId =
  | 'peach'
  | 'matcha'
  | 'sky'
  | 'aurora'
  | 'goldDark'
  | 'midnight'
  | 'seoul';

export type ThemeDef = {
  id: ThemeId;
  name: string;
  emoji: string;
  dark: boolean;
  /** Background gradient (top → bottom). Equal values = solid. */
  bg: string;
  bg2: string;
  card: string;
  card2: string;
  text: string;
  dim: string;
  faint: string;
  primary: string;
  onPrimary: string;
  accent: string;
  success: string;
  warning: string;
  danger: string;
  /** Category colors — used across the whole app for consistency */
  water: string;
  food: string;
  sport: string;
  supp: string;
  mood: string;
  med: string;
  border: string;
  tabBg: string;
  tabActive: string;
  tabInactive: string;
  /** Decorative capabilities */
  noise: boolean;
  stars: boolean;
  glass: boolean;
  waves: boolean;
  radius: number;
};

export const THEMES: Record<ThemeId, ThemeDef> = {
  peach: {
    id: 'peach', name: 'Melocotón', emoji: '🍑', dark: false,
    bg: '#FFF5EE', bg2: '#FFE9DD',
    card: '#FFFFFF', card2: '#FFF9F4',
    text: '#463731', dim: '#8A7268', faint: '#BBA79D',
    primary: '#FF8FA3', onPrimary: '#FFFFFF',
    accent: '#79D7C1',
    success: '#7FC98A', warning: '#F5B860', danger: '#F2707E',
    water: '#6FC3E8', food: '#FFA26B', sport: '#8FBF6B', supp: '#B792E0', mood: '#F7C55E', med: '#F08AAE',
    border: '#F4E1D6',
    tabBg: '#FFFFFF', tabActive: '#FF8FA3', tabInactive: '#C5AFA4',
    noise: false, stars: false, glass: false, waves: true, radius: 24,
  },
  matcha: {
    id: 'matcha', name: 'Matcha', emoji: '🍵', dark: false,
    bg: '#F3F8ED', bg2: '#E6F1DC',
    card: '#FFFFFF', card2: '#F8FBF3',
    text: '#37432F', dim: '#71805F', faint: '#A3B091',
    primary: '#7FB77E', onPrimary: '#FFFFFF',
    accent: '#F4B860',
    success: '#6FBF7A', warning: '#E8A94C', danger: '#E0716C',
    water: '#67B8D8', food: '#E89B5A', sport: '#7FB77E', supp: '#A98FD6', mood: '#E8C455', med: '#DC8BA4',
    border: '#DEEAD2',
    tabBg: '#FFFFFF', tabActive: '#5E9E5D', tabInactive: '#A8B59A',
    noise: false, stars: false, glass: false, waves: true, radius: 24,
  },
  sky: {
    id: 'sky', name: 'Cielo', emoji: '☁️', dark: false,
    bg: '#EFF6FF', bg2: '#DFEDFF',
    card: '#FFFFFF', card2: '#F6FAFF',
    text: '#31405A', dim: '#67788F', faint: '#9DABC0',
    primary: '#6FA8FF', onPrimary: '#FFFFFF',
    accent: '#FFA9C1',
    success: '#72C48D', warning: '#F0B45E', danger: '#EF7B88',
    water: '#5FB6E8', food: '#F5A163', sport: '#82C06E', supp: '#A490E8', mood: '#F3C75B', med: '#EE8FB0',
    border: '#DCE9F9',
    tabBg: '#FFFFFF', tabActive: '#4A8CF5', tabInactive: '#A5B4C9',
    noise: false, stars: false, glass: false, waves: true, radius: 24,
  },
  aurora: {
    id: 'aurora', name: 'Aurora', emoji: '🌅', dark: false,
    bg: '#FFE3EC', bg2: '#D4F1F4',
    card: '#FFFFFFEE', card2: '#FFFFFFDD',
    text: '#43354A', dim: '#7D6C86', faint: '#AC9DB4',
    primary: '#FF70A6', onPrimary: '#FFFFFF',
    accent: '#5FC9E0',
    success: '#74C795', warning: '#F0AF5B', danger: '#EE6E85',
    water: '#5FC9E0', food: '#FF9770', sport: '#8AC77A', supp: '#B48BE8', mood: '#FFD670', med: '#F286B2',
    border: '#F2DCE6',
    tabBg: '#FFFFFFF2', tabActive: '#FF70A6', tabInactive: '#B5A3BD',
    noise: true, stars: false, glass: true, waves: true, radius: 26,
  },
  goldDark: {
    id: 'goldDark', name: 'Oro Oscuro', emoji: '🏆', dark: true,
    bg: '#171209', bg2: '#241B10',
    card: '#241E13', card2: '#2E2617',
    text: '#F3E8D2', dim: '#BCA981', faint: '#83745A',
    primary: '#E3B458', onPrimary: '#241B10',
    accent: '#E8927C',
    success: '#9DBF7C', warning: '#E8A94C', danger: '#E07A6C',
    water: '#7FB8CE', food: '#E8A05E', sport: '#A4C078', supp: '#C2A0E0', mood: '#E8C455', med: '#DA93A8',
    border: '#3B301C',
    tabBg: '#20180D', tabActive: '#E3B458', tabInactive: '#7A6B4E',
    noise: true, stars: false, glass: false, waves: false, radius: 22,
  },
  midnight: {
    id: 'midnight', name: 'Midnight', emoji: '🌌', dark: true,
    bg: '#0B1026', bg2: '#171E42',
    card: '#1A2145', card2: '#222A54',
    text: '#E8ECFF', dim: '#A3ADD6', faint: '#6B76A5',
    primary: '#8B9DFF', onPrimary: '#0B1026',
    accent: '#64E3FF',
    success: '#7DD3A0', warning: '#F0C468', danger: '#F08296',
    water: '#64C8F0', food: '#F5A86E', sport: '#8ED08A', supp: '#B99BF0', mood: '#F5D06E', med: '#EE96BC',
    border: '#2A3260',
    tabBg: '#121736', tabActive: '#8B9DFF', tabInactive: '#5A6494',
    noise: false, stars: true, glass: true, waves: false, radius: 24,
  },
  seoul: {
    id: 'seoul', name: 'Seoul', emoji: '🌃', dark: true,
    bg: '#170F20', bg2: '#271632',
    card: '#251831', card2: '#2F1F3E',
    text: '#F5E9FA', dim: '#C0A6CE', faint: '#836F92',
    primary: '#FF6EC7', onPrimary: '#1D1226',
    accent: '#9D7BFF',
    success: '#7FD0A2', warning: '#F0BE64', danger: '#F27C90',
    water: '#6EC3F0', food: '#F5A070', sport: '#8FD08E', supp: '#B694F5', mood: '#F5CF6C', med: '#F08CC0',
    border: '#3A2749',
    tabBg: '#1E1329', tabActive: '#FF6EC7', tabInactive: '#6E5A80',
    noise: true, stars: true, glass: true, waves: true, radius: 26,
  },
};

export const THEME_LIST: ThemeDef[] = Object.values(THEMES);
