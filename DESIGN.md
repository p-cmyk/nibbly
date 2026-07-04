# Nibbly — Sistema de diseño y guía de continuación

Documento para continuar el desarrollo (cualquier modelo/persona) sin romper la coherencia.

## Principios

1. **Ningún color hardcodeado en pantallas.** Todo sale de `useTheme()` (`src/theme/themes.ts`). Si necesitas un color nuevo, añádelo como token a TODOS los temas.
2. **Toda página usa `<Screen>`** (`src/components/ui.tsx`) salvo las inmersivas (chat, voz, cámara, onboarding, pitch) que usan `<ScreenBG>` + header manual con `CornerButton`.
3. **Botones de esquina estilo iOS moderno**: círculo 44px arriba-izquierda (atrás `‹`) y arriba-derecha (acciones `⋯`). Ya lo hace `Screen`.
4. **Pegatinas**: cualquier alimento/deporte/suplemento se representa con `<Sticker id=…>`. Los ids viven en `src/components/Sticker.tsx` (32). Estilo: trazo `#3A2E2A` grosor 5, caritas kawaii, colores planos + 1 brillo blanco. Para añadir una, copia el patrón de cualquier entrada de `ART`.
5. **Categorías con color fijo** en todos los temas: `water/food/sport/supp/mood/med`.
6. **Texto**: componente `T` (aplica fuente `ui-rounded` y color de tema). Títulos `fontWeight 800-900`, `letterSpacing` negativo.
7. **Español en UI, inglés en código y commits.**

## Temas

`peach` (defecto Nibbly) · `matcha` · `sky` · `aurora` (degradado + `noise` + ondas) · `goldDark` · `midnight` (estrellas) · `seoul` (estrellas + glass). Flags por tema: `noise`, `stars`, `glass`, `waves`. El modo estrellas del usuario (`auto/on/off`) vive en `AppContext.starsMode`.

## Marcas

4 identidades en `src/brand/brands.ts`. Cambiar de marca (debug panel o ajustes) cambia mascota, textos con `brand.name` y tema por defecto. Las pantallas deben usar `useBrand()` para nombres, nunca "Nibbly" literal.

## Estado

`src/state/AppContext.tsx` — en memoria (sin persistencia; se pierde al recargar, correcto para el prototipo). `premium` desbloquea doctor/cámara/voz completos.

## Datos

`src/data/mock.ts` imita la futura BD (Supabase): FOODS, WEEK_MEALS (id `${day}-${slot}`), SUPPLEMENTS, SPORTS, GOALS, CHAT_SESSIONS, DOCTOR_CARDS, catálogo de pegatinas. `macrosFor(items)` calcula macros desde gramos. Migración real = sustituir este módulo por queries.

## Rutas

Ver `ALL_ROUTES` en `src/components/DebugPanel.tsx` — es el índice completo de páginas y debe mantenerse al añadir pantallas.

## Pendiente (ordenado)

1. Persistencia (AsyncStorage) de tema/marca/agua/colección.
2. Animaciones de entrada (reanimated ya instalado) y haptics.
3. Widget de agua iOS + notificaciones (requiere dev build).
4. Supabase: tablas = tipos de `mock.ts`.
5. Claude API para chat real (el canned reply está en `chat/[id].tsx`).
