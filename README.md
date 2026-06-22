# Catálogo Bleach

Aplicación móvil desarrollada con **React Native + Expo** que funciona como un catálogo interactivo de personajes del universo de *Bleach*. Permite listar personajes, filtrarlos por "mundo" (afiliación), ver su ficha en detalle, agregar nuevos personajes mediante un formulario validado y eliminarlos. Toda la información se persiste localmente en el dispositivo.

> Proyecto académico (Trabajo Práctico Integrador) orientado a la práctica de componentes, estado, hooks, listas, formularios y persistencia local en React Native.

---

## ✨ Características

- **Listado de personajes** en tarjetas con portada, nombre, badge de mundo, calificación con estrellas y descripción.
- **Filtro por mundo** mediante chips horizontales (Humano, Shinigami, Arrancar, Espada, Quincy, Hollow, Visored) + opción "Todos".
- **Ficha de detalle** en modal con portada grande, afiliación, zanpakutō, calificación y descripción completa.
- **Alta de personajes** mediante un formulario con validación de campos obligatorios.
- **Baja de personajes** con diálogo de confirmación nativo.
- **Persistencia local** automática: los cambios sobreviven al cierre de la app.
- **Datos semilla (seed)** de 14 personajes con imágenes locales incluidas.
- **Soporte de áreas seguras** (notch / barras del sistema) mediante `react-native-safe-area-context`.

---

## 🧰 Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| Expo | `~54.0.34` | Tooling, build y runtime |
| React Native | `0.81.5` | Framework de UI móvil |
| React | `19.1.0` | Librería base de componentes |
| @react-native-async-storage/async-storage | `2.2.0` | Persistencia clave-valor local |
| react-native-safe-area-context | `~5.6.0` | Manejo de áreas seguras |
| expo-status-bar | `~3.0.9` | Control de la barra de estado |

> La app usa la **Nueva Arquitectura** de React Native (`newArchEnabled: true`) y `edgeToEdge` en Android.

---

## 🚀 Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor de desarrollo de Expo
npm start
```

Con el servidor levantado, escaneá el **QR** con la app **Expo Go** (SDK 54), o presioná `a` (Android), `i` (iOS) o `w` (web).

> Si las imágenes o datos no se actualizan tras un cambio, reiniciá Metro limpiando la caché: `npx expo start -c`.

---

## 🗂 Estructura del proyecto

```
catalogo-bleach/
├── App.js                      # Componente raíz: pantalla principal, filtros, lista y orquestación
├── index.js                    # Punto de entrada (registerRootComponent)
├── app.json                    # Configuración de Expo
├── package.json                # Dependencias y scripts
│
├── components/
│   ├── FormularioPersonaje.js  # Modal de alta con validación
│   └── DetallePersonaje.js     # Modal de ficha detallada
│
├── hooks/
│   └── useCharacters.js        # Hook de estado + persistencia (CRUD)
│
├── data/
│   └── personajes.js           # Mundos, mapa de imágenes, seed y helper de imagen
│
└── assets/
    └── personajes/             # Portadas locales de los personajes seed (.jpg)
```

---

## 🧬 Modelo de datos

### Personaje
```js
{
  id:            '1',
  nombre:        'Ichigo Kurosaki',
  mundo:         'shinigami',          // referencia a MUNDOS[].id
  calificacion:  5,                    // 1–5
  descripcion:   'Protagonista...',
  afiliacion:    'Shinigami sustituto',// opcional
  zanpakuto:     'Zangetsu',           // opcional
  imagenKey:     'ichigo',             // imagen LOCAL (seeds)
  imagenUrl:     'https://...'         // imagen REMOTA (creados por el usuario)
}
```

> Un personaje usa **`imagenKey`** (imagen empaquetada) **o** **`imagenUrl`** (URL remota). El helper `fuenteImagen` resuelve cuál corresponde.

---

## 💾 Persistencia

Se utiliza **AsyncStorage** bajo una clave versionada (`@bleach_catalogo_v3`):

- Al iniciar: si la clave existe, se cargan los datos guardados; si no, se siembran los `PERSONAJES_SEED`.
- Ante cada alta o baja, el estado se vuelve a serializar y guardar automáticamente.
- Subir el sufijo de la clave (`_v2` → `_v3`) fuerza un re-seed limpio cuando cambia el formato de los datos semilla.

---

## 📄 Licencia

Proyecto de uso académico. *Bleach* y sus personajes son propiedad de Tite Kubo / Shueisha; las imágenes se utilizan con fines educativos y sin fin de lucro.
