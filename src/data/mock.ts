// Mock data layer — shaped like the future real database (Supabase-ready).
// Everything the UI shows comes from here; swapping this module for API calls
// is the migration path to a real backend.

// ---------- Perfil y salud ----------

export const PROFILE = {
  nombre: 'Pablo',
  edad: 38,
  sexo: 'Hombre',
  alturaCm: 178,
  pesoKg: 84.5,
  pesoObjetivoKg: 78,
  imc: 26.7,
  tdee: 2600, // gasto diario estimado
  objetivoKcal: 2150, // déficit suave ~450 kcal
  objetivoProteina: 140, // g
  objetivoAgua: 2500, // ml
  condiciones: [
    { id: 'lumbalgia', nombre: 'Lumbalgia leve', nota: 'Evitar impacto alto; fortalecer core y espalda baja.' },
    { id: 'lactosa', nombre: 'Intolerancia leve a la lactosa', nota: 'Preferir lácteos fermentados o sin lactosa.' },
  ],
  lesiones: [
    { id: 'tobillo', nombre: 'Esguince tobillo dcho. (2024)', nota: 'Recuperado. Calentar bien antes de correr.' },
  ],
};

export const HEALTHKIT = {
  conectado: true,
  fuente: 'Apple Salud',
  hoy: {
    pasos: 6412,
    fcReposo: 61,
    suenoHoras: 7.2,
    horasSedentario: 9.5,
    kcalActivas: 320,
    vo2max: 38.2,
  },
  pasosSemana: [8210, 5400, 9120, 4300, 7600, 11200, 6412],
  fcSemana: [62, 63, 61, 64, 62, 60, 61],
};

// ---------- Alimentos ----------

export type Food = {
  id: string;
  nombre: string;
  sticker: string;
  tipo: 'proteína' | 'carbohidrato' | 'grasa' | 'fruta' | 'verdura' | 'lácteo' | 'bebida';
  kcal100: number; // por 100 g/ml
  prot: number;
  carb: number;
  grasa: number;
  sal: number; // g por 100
  desc: string;
};

export const FOODS: Food[] = [
  { id: 'pollo', nombre: 'Pechuga de pollo', sticker: 'pollo', tipo: 'proteína', kcal100: 165, prot: 31, carb: 0, grasa: 3.6, sal: 0.1, desc: 'Proteína magra de referencia. Base perfecta para comidas principales.' },
  { id: 'salmon', nombre: 'Salmón', sticker: 'pescado', tipo: 'proteína', kcal100: 208, prot: 20, carb: 0, grasa: 13, sal: 0.1, desc: 'Rico en omega-3 EPA/DHA. Ideal 2-3 veces por semana.' },
  { id: 'huevo', nombre: 'Huevo', sticker: 'huevo', tipo: 'proteína', kcal100: 155, prot: 13, carb: 1.1, grasa: 11, sal: 0.3, desc: 'Proteína completa de máxima biodisponibilidad.' },
  { id: 'arroz', nombre: 'Arroz integral', sticker: 'arroz', tipo: 'carbohidrato', kcal100: 111, prot: 2.6, carb: 23, grasa: 0.9, sal: 0, desc: 'Carbohidrato de absorción lenta. Energía estable para entrenar.' },
  { id: 'pan', nombre: 'Pan integral', sticker: 'pan', tipo: 'carbohidrato', kcal100: 247, prot: 13, carb: 41, grasa: 3.4, sal: 1.2, desc: 'Fibra + carbohidrato complejo. Vigilar la sal en marcas comerciales.' },
  { id: 'avena', nombre: 'Avena', sticker: 'arroz', tipo: 'carbohidrato', kcal100: 389, prot: 17, carb: 66, grasa: 7, sal: 0, desc: 'Desayuno clásico: saciante, betaglucanos y energía lenta.' },
  { id: 'aguacate', nombre: 'Aguacate', sticker: 'aguacate', tipo: 'grasa', kcal100: 160, prot: 2, carb: 9, grasa: 15, sal: 0, desc: 'Grasa monoinsaturada de calidad. Media pieza es una ración.' },
  { id: 'manzana', nombre: 'Manzana', sticker: 'manzana', tipo: 'fruta', kcal100: 52, prot: 0.3, carb: 14, grasa: 0.2, sal: 0, desc: 'Snack perfecto: fibra, agua y saciedad por pocas kcal.' },
  { id: 'platano', nombre: 'Plátano', sticker: 'platano', tipo: 'fruta', kcal100: 89, prot: 1.1, carb: 23, grasa: 0.3, sal: 0, desc: 'Potasio + energía rápida. Ideal pre-entreno.' },
  { id: 'fresas', nombre: 'Fresas', sticker: 'fresa', tipo: 'fruta', kcal100: 32, prot: 0.7, carb: 7.7, grasa: 0.3, sal: 0, desc: 'Antioxidantes y vitamina C con mínimas calorías.' },
  { id: 'brocoli', nombre: 'Brócoli', sticker: 'brocoli', tipo: 'verdura', kcal100: 34, prot: 2.8, carb: 7, grasa: 0.4, sal: 0, desc: 'Micronutrientes + volumen. Llena el plato sin llenar el contador.' },
  { id: 'zanahoria', nombre: 'Zanahoria', sticker: 'zanahoria', tipo: 'verdura', kcal100: 41, prot: 0.9, carb: 10, grasa: 0.2, sal: 0.1, desc: 'Betacarotenos y crunch. Snack o guarnición.' },
  { id: 'yogur', nombre: 'Yogur griego s/lactosa', sticker: 'leche', tipo: 'lácteo', kcal100: 97, prot: 9, carb: 3.9, grasa: 5, sal: 0.1, desc: 'Proteína + probióticos. Versión sin lactosa por tu intolerancia.' },
  { id: 'queso', nombre: 'Queso curado', sticker: 'queso', tipo: 'lácteo', kcal100: 402, prot: 25, carb: 1.3, grasa: 33, sal: 1.8, desc: 'Denso en calorías y sal: raciones pequeñas (30 g).' },
  { id: 'cafe', nombre: 'Café solo', sticker: 'cafe', tipo: 'bebida', kcal100: 2, prot: 0.1, carb: 0, grasa: 0, sal: 0, desc: 'Cafeína ≈ rendimiento. Último café antes de las 15:00 para no tocar el sueño.' },
  { id: 'agua', nombre: 'Agua', sticker: 'agua', tipo: 'bebida', kcal100: 0, prot: 0, carb: 0, grasa: 0, sal: 0, desc: 'La base de todo. Tu objetivo: 2,5 L al día.' },
];

export const foodById = (id: string) => FOODS.find((f) => f.id === id);

export type MealItem = { foodId: string; g: number };

export function macrosFor(items: MealItem[]) {
  let kcal = 0, prot = 0, carb = 0, grasa = 0, sal = 0;
  for (const it of items) {
    const f = foodById(it.foodId);
    if (!f) continue;
    const k = it.g / 100;
    kcal += f.kcal100 * k; prot += f.prot * k; carb += f.carb * k; grasa += f.grasa * k; sal += f.sal * k;
  }
  return { kcal: Math.round(kcal), prot: Math.round(prot), carb: Math.round(carb), grasa: Math.round(grasa), sal: +sal.toFixed(1) };
}

// ---------- Plan semanal de comidas ----------

export type SlotId = 'desayuno' | 'media' | 'almuerzo' | 'merienda' | 'cena';

export const SLOTS: { id: SlotId; nombre: string; franja: string; icon: string }[] = [
  { id: 'desayuno', nombre: 'Desayuno', franja: '07:00 – 09:00', icon: '☀️' },
  { id: 'media', nombre: 'Media mañana', franja: '10:30 – 12:00', icon: '🥪' },
  { id: 'almuerzo', nombre: 'Almuerzo', franja: '13:30 – 15:00', icon: '🍽️' },
  { id: 'merienda', nombre: 'Merienda', franja: '17:00 – 18:30', icon: '🍓' },
  { id: 'cena', nombre: 'Cena', franja: '20:00 – 21:30', icon: '🌙' },
];

export const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
export const TODAY_INDEX = 4; // viernes

export type Meal = {
  id: string; // `${dayIndex}-${slot}`
  day: number;
  slot: SlotId;
  titulo: string;
  items: MealItem[];
  porQue: string;
  hecho: boolean; // ya registrada como comida
};

const M = (day: number, slot: SlotId, titulo: string, items: MealItem[], porQue: string, hecho = false): Meal => ({
  id: `${day}-${slot}`, day, slot, titulo, items, porQue, hecho,
});

export const WEEK_MEALS: Meal[] = [
  // Lunes
  M(0, 'desayuno', 'Avena con plátano', [{ foodId: 'avena', g: 60 }, { foodId: 'platano', g: 120 }, { foodId: 'cafe', g: 200 }], 'Energía lenta para empezar la semana; el plátano aporta potasio para el entreno de fuerza de hoy.', true),
  M(0, 'media', 'Yogur con fresas', [{ foodId: 'yogur', g: 170 }, { foodId: 'fresas', g: 100 }], 'Proteína a media mañana para repartir tus 140 g diarios.', true),
  M(0, 'almuerzo', 'Pollo con arroz y brócoli', [{ foodId: 'pollo', g: 180 }, { foodId: 'arroz', g: 150 }, { foodId: 'brocoli', g: 150 }], 'Comida ancla: 40 g de proteína + carbohidrato para recuperar el entreno.', true),
  M(0, 'merienda', 'Manzana y queso', [{ foodId: 'manzana', g: 150 }, { foodId: 'queso', g: 30 }], 'Snack saciante que evita llegar a la cena con hambre.', true),
  M(0, 'cena', 'Salmón con aguacate', [{ foodId: 'salmon', g: 150 }, { foodId: 'aguacate', g: 70 }, { foodId: 'pan', g: 40 }], 'Omega-3 + grasas buenas; cena ligera en carbohidrato porque el día fue sedentario tras el entreno.', true),
  // Martes
  M(1, 'desayuno', 'Tostadas con huevo', [{ foodId: 'pan', g: 80 }, { foodId: 'huevo', g: 110 }, { foodId: 'cafe', g: 200 }], 'Desayuno salado alto en proteína: más saciedad hasta el almuerzo.', true),
  M(1, 'media', 'Plátano', [{ foodId: 'platano', g: 120 }], 'Snack rápido pre-paseo.', true),
  M(1, 'almuerzo', 'Bowl de arroz, huevo y aguacate', [{ foodId: 'arroz', g: 180 }, { foodId: 'huevo', g: 110 }, { foodId: 'aguacate', g: 50 }, { foodId: 'zanahoria', g: 80 }], 'Bowl completo: energía media para un día de trabajo intenso.', true),
  M(1, 'merienda', 'Yogur griego', [{ foodId: 'yogur', g: 170 }], 'Proteína extra para llegar al objetivo diario.', true),
  M(1, 'cena', 'Pollo con verduras', [{ foodId: 'pollo', g: 160 }, { foodId: 'brocoli', g: 200 }, { foodId: 'zanahoria', g: 100 }], 'Cena de volumen: mucho plato, pocas kcal, día sin entreno.', true),
  // Miércoles
  M(2, 'desayuno', 'Avena con fresas', [{ foodId: 'avena', g: 60 }, { foodId: 'fresas', g: 120 }, { foodId: 'cafe', g: 200 }], 'Carbohidrato pre-carrera de hoy: corres a las 19:00.', true),
  M(2, 'media', 'Manzana', [{ foodId: 'manzana', g: 150 }], 'Ligero: hoy toca carrera por la tarde.', true),
  M(2, 'almuerzo', 'Salmón con arroz', [{ foodId: 'salmon', g: 140 }, { foodId: 'arroz', g: 160 }, { foodId: 'brocoli', g: 100 }], 'Combustible principal del día de carrera.', true),
  M(2, 'merienda', 'Plátano pre-entreno', [{ foodId: 'platano', g: 120 }], '30-60 min antes de correr: energía rápida sin pesadez.', true),
  M(2, 'cena', 'Tortilla con pan', [{ foodId: 'huevo', g: 165 }, { foodId: 'pan', g: 60 }, { foodId: 'zanahoria', g: 80 }], 'Recuperación post-carrera: proteína + algo de carbohidrato.', true),
  // Jueves
  M(3, 'desayuno', 'Yogur, avena y fruta', [{ foodId: 'yogur', g: 170 }, { foodId: 'avena', g: 40 }, { foodId: 'fresas', g: 100 }], 'Mezcla saciante; jueves es tu día más sedentario (9-11 h sentado).', true),
  M(3, 'media', 'Café y manzana', [{ foodId: 'cafe', g: 200 }, { foodId: 'manzana', g: 150 }], 'Pausa activa: aprovecha para caminar 10 min.', true),
  M(3, 'almuerzo', 'Pollo con pan y aguacate', [{ foodId: 'pollo', g: 170 }, { foodId: 'pan', g: 70 }, { foodId: 'aguacate', g: 60 }], 'Sándwich-bowl: práctico para el día de más trabajo.', true),
  M(3, 'merienda', 'Zanahoria y queso', [{ foodId: 'zanahoria', g: 120 }, { foodId: 'queso', g: 30 }], 'Crunch + grasa buena para el bajón de las 17:00.', true),
  M(3, 'cena', 'Cena ligera de pescado', [{ foodId: 'salmon', g: 130 }, { foodId: 'brocoli', g: 180 }], 'Día sedentario = cena baja en carbohidrato.', true),
  // Viernes (HOY)
  M(4, 'desayuno', 'Avena con plátano', [{ foodId: 'avena', g: 60 }, { foodId: 'platano', g: 120 }, { foodId: 'cafe', g: 200 }], 'Clásico que funciona: energía estable toda la mañana.', true),
  M(4, 'media', 'Yogur con fresas', [{ foodId: 'yogur', g: 170 }, { foodId: 'fresas', g: 100 }], 'Reparto de proteína: llevas 38 g, objetivo 140 g.', true),
  M(4, 'almuerzo', 'Pollo, arroz y brócoli', [{ foodId: 'pollo', g: 180 }, { foodId: 'arroz', g: 150 }, { foodId: 'brocoli', g: 150 }], 'Tu comida ancla de los días de gimnasio.', false),
  M(4, 'merienda', 'Manzana y queso', [{ foodId: 'manzana', g: 150 }, { foodId: 'queso', g: 30 }], 'Puente hasta la cena; mañana madrugas para la bici.', false),
  M(4, 'cena', 'Salmón con aguacate', [{ foodId: 'salmon', g: 150 }, { foodId: 'aguacate', g: 70 }, { foodId: 'pan', g: 40 }], 'Omega-3 antes del día de bici; cena antes de las 21:00 para dormir mejor.', false),
  // Sábado
  M(5, 'desayuno', 'Desayuno pre-ruta', [{ foodId: 'avena', g: 70 }, { foodId: 'platano', g: 120 }, { foodId: 'yogur', g: 100 }], 'Ruta de bici de 90 min: desayuno más grande 1 h antes de salir.', false),
  M(5, 'media', 'Plátano en ruta', [{ foodId: 'platano', g: 120 }], 'Repostaje a mitad de ruta.', false),
  M(5, 'almuerzo', 'Comida libre consciente', [{ foodId: 'arroz', g: 200 }, { foodId: 'pollo', g: 150 }, { foodId: 'aguacate', g: 60 }], 'Post-ruta: repón glucógeno. Sábado admite flexibilidad.', false),
  M(5, 'merienda', 'Fresas con yogur', [{ foodId: 'fresas', g: 150 }, { foodId: 'yogur', g: 120 }], 'Postre-merienda ligero.', false),
  M(5, 'cena', 'Cena social ligera', [{ foodId: 'huevo', g: 110 }, { foodId: 'pan', g: 50 }, { foodId: 'queso', g: 30 }], 'Si sales a cenar: prioriza proteína y no llegues con hambre.', false),
  // Domingo
  M(6, 'desayuno', 'Tostadas con aguacate y huevo', [{ foodId: 'pan', g: 80 }, { foodId: 'aguacate', g: 70 }, { foodId: 'huevo', g: 55 }], 'Desayuno lento de domingo: disfruta sin prisa.', false),
  M(6, 'media', 'Café de media mañana', [{ foodId: 'cafe', g: 200 }], 'Paseo + café: 6.000 pasos antes de comer.', false),
  M(6, 'almuerzo', 'Asado familiar equilibrado', [{ foodId: 'pollo', g: 200 }, { foodId: 'arroz', g: 120 }, { foodId: 'zanahoria', g: 100 }], 'Comida familiar: ración de proteína grande, carbohidrato moderado.', false),
  M(6, 'merienda', 'Manzana', [{ foodId: 'manzana', g: 150 }], 'Ligero para cerrar bien la semana.', false),
  M(6, 'cena', 'Cena de reset', [{ foodId: 'salmon', g: 140 }, { foodId: 'brocoli', g: 200 }], 'Domingo noche: cena limpia y pronto. Mañana empieza una semana nueva.', false),
];

export const mealById = (id: string) => WEEK_MEALS.find((m) => m.id === id);
export const mealsOfDay = (day: number) => WEEK_MEALS.filter((m) => m.day === day);
export const dayMacros = (day: number) => macrosFor(mealsOfDay(day).flatMap((m) => m.items));

// ---------- Suplementos ----------

export type Supplement = {
  id: string;
  nombre: string;
  sticker: string;
  dosis: string;
  momento: string;
  dias: boolean[]; // L-D
  porQue: string;
  color: string;
};

export const SUPPLEMENTS: Supplement[] = [
  { id: 'omega3', nombre: 'Omega-3', sticker: 'omega3', dosis: '1 g EPA+DHA', momento: 'Desayuno', dias: [true, true, true, true, true, true, true], porQue: 'Apoyo cardiovascular y antiinflamatorio; complementa los 2 días de pescado azul.', color: '#F5B860' },
  { id: 'vitd', nombre: 'Vitamina D3', sticker: 'vitd', dosis: '2000 UI', momento: 'Desayuno', dias: [true, true, true, true, true, false, false], porQue: 'Trabajas en interior 9+ h/día; analítica de marzo mostró 24 ng/ml (bajo).', color: '#FFD670' },
  { id: 'magnesio', nombre: 'Magnesio', sticker: 'magnesio', dosis: '300 mg', momento: 'Antes de dormir', dias: [true, true, true, true, true, true, true], porQue: 'Mejora del descanso y función muscular; útil con tu carga de entrenamiento.', color: '#B48BE8' },
  { id: 'creatina', nombre: 'Creatina', sticker: 'creatina', dosis: '5 g', momento: 'Post-entreno', dias: [true, false, true, false, true, true, false], porQue: 'El suplemento con más evidencia para fuerza. Tomar los días de entreno.', color: '#6EC3F0' },
  { id: 'calcio', nombre: 'Calcio', sticker: 'calcio', dosis: '500 mg', momento: 'Cena', dias: [false, true, false, true, false, false, true], porQue: 'Refuerzo por tu ingesta láctea reducida (intolerancia a la lactosa).', color: '#8FD08E' },
];

export const suppById = (id: string) => SUPPLEMENTS.find((s) => s.id === id);

// ---------- Deporte ----------

export type Sport = {
  id: string;
  nombre: string;
  sticker: string;
  nivel: 'ultra suave' | 'suave' | 'medio' | 'intenso';
  kcalHora: number;
  desc: string;
  apto: string; // nota vs condiciones del usuario
};

export const SPORTS: Sport[] = [
  { id: 'caminar', nombre: 'Caminar', sticker: 'zapatilla', nivel: 'ultra suave', kcalHora: 250, desc: 'La base de todo. Cuenta cada paso: tu reloj ya lo mide solo.', apto: 'Perfecto para tu lumbalgia: sin impacto.' },
  { id: 'golf', nombre: 'Golf', sticker: 'golf', nivel: 'ultra suave', kcalHora: 300, desc: '18 hoyos caminando ≈ 10.000 pasos. Deporte social y al aire libre.', apto: 'Cuida la técnica del swing por tu espalda.' },
  { id: 'bici', nombre: 'Bici (parque o casa)', sticker: 'bici', nivel: 'suave', kcalHora: 400, desc: 'Cardio sin impacto, regulable a tu ritmo. Tu ruta del sábado.', apto: 'Ideal: cero impacto en tobillo y espalda.' },
  { id: 'natacion', nombre: 'Natación', sticker: 'natacion', nivel: 'medio', kcalHora: 500, desc: 'Trabajo completo de cuerpo con cero impacto articular.', apto: 'Excelente para descargar la zona lumbar.' },
  { id: 'fuerza', nombre: 'Fuerza (gimnasio)', sticker: 'pesa', nivel: 'medio', kcalHora: 450, desc: 'Tu prioridad nº1 para "ser más fuerte": 3 días/semana.', apto: 'Core y espalda baja con progresión supervisada.' },
  { id: 'correr', nombre: 'Correr', sticker: 'zapatilla', nivel: 'intenso', kcalHora: 600, desc: 'Camino directo a tu objetivo 10K de octubre.', apto: 'Calienta tobillo derecho; aumenta volumen +10 %/semana máx.' },
  { id: 'futbol', nombre: 'Fútbol', sticker: 'futbol', nivel: 'intenso', kcalHora: 550, desc: 'Intervalos disfrazados de juego. Con amigos, sin darte cuenta.', apto: 'Riesgo de giro para el tobillo: usa tobillera.' },
];

export const sportById = (id: string) => SPORTS.find((s) => s.id === id);

export type Workout = { day: number; sportId: string; min: number; hecho: boolean; hora: string };

export const WEEK_WORKOUTS: Workout[] = [
  { day: 0, sportId: 'fuerza', min: 45, hecho: true, hora: '18:30' },
  { day: 2, sportId: 'correr', min: 30, hecho: true, hora: '19:00' },
  { day: 4, sportId: 'fuerza', min: 45, hecho: false, hora: '18:30' },
  { day: 5, sportId: 'bici', min: 90, hecho: false, hora: '09:00' },
];

// ---------- Agua / semana ----------

export const WATER_WEEK = [1900, 2300, 2500, 1700, 1150, 0, 0]; // ml, hoy = viernes en curso
export const SEDENTARY_WEEK = [8.5, 9.0, 7.5, 10.5, 9.5, 0, 0]; // horas
export const SPORT_WEEK = [45, 0, 30, 0, 0, 0, 0]; // min hechos

// Calorías consumidas últimos 7 días (hoy = índice 4, parcial en vivo)
export const KCAL_WEEK = [2210, 2050, 2320, 1980, 2150, 0, 0];

/** Frase de esfuerzo: qué hacer para cuadrar el día con el objetivo. */
export function kcalAdvice(kcal: number): { txt: string; tone: 'ok' | 'up' | 'down' } {
  const diff = kcal - PROFILE.objetivoKcal;
  if (diff > 80) return { txt: `Te pasas en ${diff} kcal → recorta en la cena (el pan es el candidato fácil)`, tone: 'down' };
  if (diff < -80) return { txt: `Vas ${-diff} kcal por debajo → añade proteína a la media mañana`, tone: 'up' };
  return { txt: 'Clavado en tu objetivo — mantén así ✨', tone: 'ok' };
}

// ---------- Objetivos ----------

export type Goal = {
  id: string;
  texto: string;
  emoji: string;
  color: string;
  progreso: number; // 0..1
  detalle: string;
  fecha: string;
};

export const GOALS: Goal[] = [
  { id: 'peso', texto: 'Bajar a 78 kg', emoji: '⚖️', color: '#FF8FA3', progreso: 0.42, detalle: 'De 87,2 → 84,5 kg. Ritmo actual: −0,35 kg/semana. Proyección: mediados de octubre.', fecha: 'Oct 2026' },
  { id: 'fuerte', texto: 'Ser más fuerte', emoji: '💪', color: '#79D7C1', progreso: 0.55, detalle: 'Press banca 60 → 72,5 kg. Sentadilla 80 → 95 kg. Siguiente hito: banca 80 kg.', fecha: 'Dic 2026' },
  { id: '10k', texto: 'Correr 10K', emoji: '🏃', color: '#6FA8FF', progreso: 0.3, detalle: 'Mejor marca actual: 5,2 km seguidos. Plan de 12 semanas en curso.', fecha: 'Oct 2026' },
  { id: 'dormir', texto: 'Dormir 8 h', emoji: '😴', color: '#B48BE8', progreso: 0.65, detalle: 'Media actual 7,2 h. Bloqueo de pantallas 23:00 funcionando 5/7 días.', fecha: 'Continuo' },
];

// Serie de peso (12 semanas) + proyección (4 más)
export const WEIGHT_SERIES = [87.2, 87.0, 86.5, 86.6, 86.1, 85.8, 85.4, 85.5, 85.1, 84.9, 84.7, 84.5];
export const WEIGHT_PROJECTION = [84.5, 84.1, 83.7, 83.3, 82.9];
export const WEIGHT_GOAL = 78;

// ---------- IA: sesiones de chat ----------

export type ChatMsg = { role: 'user' | 'ai'; text: string };
export type ChatSession = { id: string; titulo: string; fecha: string; mensajes: ChatMsg[] };

export const CHAT_SESSIONS: ChatSession[] = [
  {
    id: 's1', titulo: 'Cenas tardías y sueño', fecha: 'Hace 2 días',
    mensajes: [
      { role: 'user', text: 'Últimamente ceno a las 22:30 y duermo fatal, ¿tiene que ver?' },
      { role: 'ai', text: 'Casi seguro que sí, Pablo. Tus datos de Apple Salud muestran que los días que cenas después de las 22:00 tu sueño profundo baja un 18 % de media. 🌙' },
      { role: 'ai', text: 'Propuesta: adelantamos tu franja de cena a 20:00–21:30 esta semana y lo comparamos el domingo. ¿Te lo cambio en el plan?' },
      { role: 'user', text: 'Vale, cámbialo' },
      { role: 'ai', text: '¡Hecho! ✅ He movido la franja de cena. También te he puesto un recordatorio suave a las 19:45. Pequeño mordisquito, gran diferencia.' },
    ],
  },
  {
    id: 's2', titulo: 'Proteína: ¿llego a 140 g?', fecha: 'Hace 5 días',
    mensajes: [
      { role: 'user', text: '¿Estoy comiendo suficiente proteína?' },
      { role: 'ai', text: 'Esta semana tu media es 118 g/día, objetivo 140 g. El hueco está en la media mañana: los días que solo tomas fruta te quedas ~25 g corto.' },
      { role: 'ai', text: 'Solución fácil: yogur griego sin lactosa (17 g) en la media mañana. Ya está en tu plan de Lun/Vie. ¿Lo extiendo al resto de días?' },
      { role: 'user', text: 'Sí, ponlo todos los días' },
      { role: 'ai', text: 'Extendido ✅. Nueva proyección: 139 g/día. ¡Objetivo prácticamente cubierto! 🎯' },
    ],
  },
  {
    id: 's3', titulo: 'Dolor lumbar tras sentadilla', fecha: 'Hace 1 semana',
    mensajes: [
      { role: 'user', text: 'Me molestó la lumbar después de las sentadillas del lunes' },
      { role: 'ai', text: 'Gracias por contármelo — lo apunto en tu ficha de salud. Con tu historial de lumbalgia, sugiero: bajar 10 % el peso 2 semanas, añadir bird-dog y plancha al calentamiento, y grabar un vídeo de tu técnica para revisarla.' },
      { role: 'user', text: 'Ok, ¿me cambias la rutina?' },
      { role: 'ai', text: 'Rutina ajustada ✅. Si la molestia pasa de 3/10 o dura más de una semana, te recomendaré consultar a un fisioterapeuta humano. Yo te acompaño, pero no sustituyo a tu médico. 💙' },
    ],
  },
];

// ---------- Doctor / Decisiones (matriz IA) ----------

export type DoctorCard = {
  id: string;
  tipo: 'detección' | 'propuesta' | 'pregunta' | 'logro';
  titulo: string;
  detalle: string;
  accion: string;
  emoji: string;
  estado: 'nueva' | 'aceptada' | 'descartada';
};

export const DOCTOR_CARDS: DoctorCard[] = [
  { id: 'd1', tipo: 'detección', emoji: '🌙', titulo: 'Cenas tardías entre semana', detalle: 'Los martes y jueves cenas de media a las 22:10. Tu sueño profundo esos días cae un 18 %.', accion: 'Adelantar franja de cena a 20:00–21:30', estado: 'aceptada' },
  { id: 'd2', tipo: 'detección', emoji: '🪑', titulo: 'Jueves ultra-sedentario', detalle: '10,5 h sentado de media los jueves. Es tu peor día y coincide con tu día sin entreno.', accion: 'Insertar 3 pausas de paseo de 10 min (11:00, 16:00, 18:30)', estado: 'nueva' },
  { id: 'd3', tipo: 'propuesta', emoji: '💧', titulo: 'Hidratación irregular', detalle: 'Llegas a 2,5 L solo 2 de 7 días. Los días de entreno te quedas 600 ml corto justo cuando más necesitas.', accion: 'Recordatorio inteligente 90 min antes de entrenar', estado: 'nueva' },
  { id: 'd4', tipo: 'pregunta', emoji: '☕', titulo: '¿Cafés después de comer?', detalle: 'Para afinar tu plan de sueño necesito saber cuántos cafés tomas después de las 15:00 (no los registras).', accion: 'Responder en el chat (30 segundos)', estado: 'nueva' },
  { id: 'd5', tipo: 'logro', emoji: '🎉', titulo: '4 semanas de constancia', detalle: 'Has registrado comidas 26 de los últimos 28 días. Estás en el 5 % más constante de usuarios.', accion: 'Pegatina dorada desbloqueada', estado: 'nueva' },
  { id: 'd6', tipo: 'propuesta', emoji: '🐟', titulo: 'Omega-3: sinergia detectada', detalle: 'Comes salmón 2×/semana + suplemento diario. Puedes reducir el suplemento a 5 días/semana sin perder beneficio.', accion: 'Ajustar periodicidad del Omega-3', estado: 'nueva' },
];

// ---------- Suministros ----------

export type Supply = { id: string; nombre: string; sticker: string; precio: string; porQue: string };

export const SUPPLIES: Supply[] = [
  { id: 'bidon', nombre: 'Bidón 1 L con marcas de hora', sticker: 'agua', precio: '12 €', porQue: 'Tu adherencia al agua sube cuando tienes referencia visual (según tus propios datos de abril).' },
  { id: 'tobillera', nombre: 'Tobillera deportiva', sticker: 'zapatilla', precio: '18 €', porQue: 'Recomendada para fútbol y carrera por tu esguince de 2024.' },
  { id: 'esterilla', nombre: 'Esterilla + banda elástica', sticker: 'pesa', precio: '35 €', porQue: 'Para el trabajo de core en casa que protege tu lumbar.' },
  { id: 'bolas', nombre: 'Bolas de golf (docena)', sticker: 'golf', precio: '24 €', porQue: 'Dentro de tu presupuesto mensual de deporte (50 €). Quedan 26 € este mes.' },
];

// ---------- Pegatinas: catálogo ----------

export type StickerMeta = { id: string; nombre: string; rareza: 'común' | 'rara' | 'dorada'; como: string };

export const STICKER_CATALOG: StickerMeta[] = [
  { id: 'agua', nombre: 'Gotita', rareza: 'común', como: 'Registra agua por primera vez' },
  { id: 'manzana', nombre: 'Manzana', rareza: 'común', como: 'Registra una fruta' },
  { id: 'platano', nombre: 'Plátano', rareza: 'común', como: 'Registra un pre-entreno' },
  { id: 'brocoli', nombre: 'Brócoli', rareza: 'común', como: 'Registra 3 verduras en un día' },
  { id: 'zanahoria', nombre: 'Zanahoria', rareza: 'común', como: 'Snack saludable a media tarde' },
  { id: 'pollo', nombre: 'Pollito Power', rareza: 'común', como: 'Llega a tu objetivo de proteína' },
  { id: 'pescado', nombre: 'Salmón Zen', rareza: 'rara', como: 'Come pescado azul 2 veces en una semana' },
  { id: 'huevo', nombre: 'Huevito', rareza: 'común', como: 'Desayuno con proteína' },
  { id: 'leche', nombre: 'Yogurín', rareza: 'común', como: '5 lácteos en una semana' },
  { id: 'queso', nombre: 'Quesito', rareza: 'común', como: 'Ración medida de queso (30 g)' },
  { id: 'pan', nombre: 'Panecillo', rareza: 'común', como: 'Semana de integrales' },
  { id: 'arroz', nombre: 'Bol de arroz', rareza: 'común', como: 'Comida post-entreno completa' },
  { id: 'aguacate', nombre: 'Aguacatito', rareza: 'rara', como: '7 días de grasas saludables' },
  { id: 'fresa', nombre: 'Fresita', rareza: 'común', como: 'Postre de fruta 3 días seguidos' },
  { id: 'cafe', nombre: 'Cafelito', rareza: 'común', como: 'Último café antes de las 15:00, 5 días' },
  { id: 'omega3', nombre: 'Omega-3', rareza: 'común', como: 'Racha de 7 días de suplemento' },
  { id: 'calcio', nombre: 'Calcio', rareza: 'común', como: 'Mes completo de calcio' },
  { id: 'magnesio', nombre: 'Magnesio Nocturno', rareza: 'rara', como: '14 noches de magnesio + 7 h de sueño' },
  { id: 'vitd', nombre: 'Solecito D', rareza: 'común', como: 'Racha de vitamina D entre semana' },
  { id: 'creatina', nombre: 'Creatina', rareza: 'rara', como: '4 semanas de creatina en días de entreno' },
  { id: 'pesa', nombre: 'Pesita', rareza: 'común', como: 'Primera sesión de fuerza' },
  { id: 'zapatilla', nombre: 'Zapatilla Veloz', rareza: 'común', como: '10.000 pasos en un día' },
  { id: 'bici', nombre: 'Bicicleta', rareza: 'común', como: 'Ruta de más de 60 min' },
  { id: 'golf', nombre: 'Hoyo en Uno', rareza: 'rara', como: '18 hoyos caminando' },
  { id: 'futbol', nombre: 'Balón de Oro', rareza: 'rara', como: 'Partido completo registrado' },
  { id: 'natacion', nombre: 'Delfín', rareza: 'rara', como: '1 km nadando' },
  { id: 'corazon', nombre: 'Corazón Fuerte', rareza: 'dorada', como: 'FC en reposo por debajo de 60' },
  { id: 'estrella', nombre: 'Constancia Estelar', rareza: 'dorada', como: '28 días seguidos registrando' },
  { id: 'nibbly', nombre: 'Nibbly', rareza: 'dorada', como: 'Completa tu primer objetivo' },
  { id: 'momo', nombre: 'Momo', rareza: 'dorada', como: 'Semana perfecta de equilibrio' },
  { id: 'yuzu', nombre: 'Yuzu', rareza: 'dorada', como: 'Mes con 12+ entrenos' },
  { id: 'kero', nombre: 'Kero', rareza: 'dorada', como: '30 días llegando al agua objetivo' },
];
