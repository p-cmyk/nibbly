<div align="center">

# 🍑 Nibbly

### Tu salud, a mordisquitos

**La app de nutrición con IA que la gente quiere usar cada día.**
Plan de comidas por franjas · Doctora IA · Agua arrastrable · Pegatinas coleccionables

![Expo](https://img.shields.io/badge/Expo-SDK%2057-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.8x-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Estado](https://img.shields.io/badge/estado-prototipo%20UI%20completo-FF8FA3)

</div>

---

## ✨ ¿Qué es Nibbly?

Nibbly es **la revolución IA de la salud personal**: una app iPhone-first que une nutrición, hidratación, deporte, suplementos y estado de ánimo en un solo sistema — con una IA que analiza en profundidad y te acompaña como una nutricionista de verdad.

| 🍽️ Nutrición | 💧 Hidratación | 🏃 Deporte | 🩺 Doctora IA |
|---|---|---|---|
| Plan semanal por **franjas de tiempo**, no horas rígidas. Macros de cada comida y del día. | Tanque de agua **arrastrable** estilo Apple Watch, con vista semanal. | Del paseo al triatlón: catálogo por intensidad, adaptado a tus lesiones. | Análisis profundo + **matriz de Decisiones**: tarjetas que aceptas y se aplican a tu app. |

Y además: 🌟 **32 pegatinas coleccionables** dibujadas a mano (comunes, raras y doradas) · 🎯 objetivos tipo **post-it** con proyección de peso · 📸 **foto-registro IA** con cámara y vídeo · 🎙️ conversación por **voz en tiempo real** · ❤️ integración con **Apple Salud** (mock en el prototipo).

## 🎨 Diseño

- **4 identidades de marca completas** — Nibbly 🍑, Momo 🍑, Yuzu 🍋 y Kero 🐸 — intercambiables en vivo.
- **7 temas**: Melocotón, Matcha, Cielo, Aurora (degradado + ruido fotográfico + ondas estilo Arc), Oro Oscuro, Midnight y Seoul (con estrellas animadas ✨).
- Kawaii + pastel + detalles iOS modernos (botones de esquina grandes, tarjetas redondeadas, tipografía redondeada).
- **Panel de debug flotante**: bola arrastrable (o tecla `R` en web) con navegador de todas las páginas, selector de marca y de tema.

## 🚀 Ejecutar

```bash
npm install
npx expo start --tunnel   # QR escaneable desde cualquier red con Expo Go
```

Escanea el QR con la cámara del iPhone (necesitas [Expo Go](https://apps.apple.com/app/expo-go/id982107779)), o en Expo Go usa **"Enter URL manually"** con la URL `exp://…` que imprime la terminal.

## 🗂️ Estructura

```
src/
├── app/            # Rutas (expo-router): tabs + 20+ pantallas
│   ├── (tabs)/     # Hoy · Plan · [+] · Coach · Perfil
│   ├── chat/[id]   # Chat IA con historial de sesiones
│   ├── doctor      # Doctora IA · matriz de Decisiones (premium)
│   ├── editor/[id] # Editor de periodicidad (cualquier elemento)
│   └── ...
├── components/     # Design system: ui kit, charts, pegatinas SVG, fondos
├── theme/          # 7 temas (tokens completos)
├── brand/          # 4 identidades de marca
├── state/          # Estado global (tema, marca, premium, agua, colección)
└── data/           # Capa mock con forma de base de datos real (Supabase-ready)
```

## 🧠 Decisiones de producto

- **Registro sin fricción**: la mayor causa de abandono es apuntar comida a mano → foto/vídeo + IA.
- **Análisis una vez, sirve a todos**: cuando un usuario añade un alimento/deporte nuevo, la IA lo analiza una vez y la ficha queda para toda la base de usuarios → coste IA mínimo.
- **Freemium honesto**: la app gratis funciona completa con IA ligera; Nibbly+ (6,99 €/mes) añade doctora, foto-registro y voz.
- **Salud responsable**: la IA acompaña, no diagnostica; ante señales serias siempre deriva a profesionales.

## 🗺️ Roadmap

- [x] Prototipo UI completo con datos mock (este repo)
- [ ] Backend Supabase (la capa `src/data` ya tiene su forma)
- [ ] HealthKit real (requiere development build)
- [ ] IA real: Claude API para chat/doctora + visión para foto-registro
- [ ] Widget iOS de agua + notificaciones
- [ ] TestFlight beta

## 📱 Landing

La landing de la startup está en [`landing/index.html`](landing/index.html) — ábrela en el navegador.
El **pitch deck** para inversores vive dentro de la propia app: Ajustes → Pitch para inversores 🚀

---

<div align="center">
Hecho con 💛, Expo y Claude · <code>dev</code> = trabajo · <code>stable</code> = producción
</div>
