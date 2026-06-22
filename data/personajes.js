// ---------------------------------------------------------------------------
// data/personajes.js
// Capa de dominio: mundos (facciones), imágenes locales, helper y datos semilla.
// ---------------------------------------------------------------------------

// Los "mundos" o facciones del universo de Bleach.
// Cada uno lleva un color identitario que se usa en badges y filtros.
export const MUNDOS = [
  { id: 'humano',    label: 'Humano',    color: '#2563EB' },
  { id: 'shinigami', label: 'Shinigami', color: '#0F172A' },
  { id: 'arrancar',  label: 'Arrancar',  color: '#4B5563' },
  { id: 'espada',    label: 'Espada',    color: '#4338CA' },
  { id: 'quincy',    label: 'Quincy',    color: '#0891B2' },
  { id: 'hollow',    label: 'Hollow',    color: '#7C3AED' },
  { id: 'visored',   label: 'Visored',   color: '#DC2626' },
];

// Mapa de imágenes LOCALES. Metro exige require() ESTÁTICOS (no rutas dinámicas
// armadas con variables), por eso registramos cada imagen con una clave fija.
export const IMAGENES = {
  ichigo:    require('../assets/personajes/ichigo.jpg'),
  rukia:     require('../assets/personajes/rukia.jpg'),
  renji:     require('../assets/personajes/renji.jpg'),
  byakuya:   require('../assets/personajes/byakuya.jpg'),
  toshiro:   require('../assets/personajes/toshiro.jpg'),
  kenpachi:  require('../assets/personajes/kenpachi.jpg'),
  urahara:   require('../assets/personajes/urahara.jpg'),
  orihime:   require('../assets/personajes/orihime.jpg'),
  chad:      require('../assets/personajes/chad.jpg'),
  uryu:      require('../assets/personajes/uryu.jpg'),
  grimmjow:  require('../assets/personajes/grimmjow.jpg'),
  ulquiorra: require('../assets/personajes/ulquiorra.jpg'),
  starrk:    require('../assets/personajes/starrk.jpg'),
  shinji:    require('../assets/personajes/shinji.jpg'),
};

// Resuelve la fuente de la imagen de un personaje:
//   - seeds  -> imagen LOCAL vía clave (imagenKey)
//   - creados por el usuario -> imagen REMOTA vía URL (imagenUrl)
// Demuestra que <Image> acepta tanto require() local como { uri } remoto.
export function fuenteImagen(item) {
  if (item.imagenKey && IMAGENES[item.imagenKey]) return IMAGENES[item.imagenKey];
  return { uri: item.imagenUrl };
}

// Datos semilla: se cargan SOLO la primera vez (cuando AsyncStorage está vacío).
export const PERSONAJES_SEED = [
  { id: '1', nombre: 'Ichigo Kurosaki', mundo: 'shinigami', calificacion: 5, imagenKey: 'ichigo',
    afiliacion: 'Shinigami sustituto', zanpakuto: 'Zangetsu',
    descripcion: 'Protagonista de la serie. Estudiante que obtiene poderes de shinigami y termina enfrentando amenazas de todos los mundos.' },
  { id: '2', nombre: 'Rukia Kuchiki', mundo: 'shinigami', calificacion: 5, imagenKey: 'rukia',
    afiliacion: '13ª División', zanpakuto: 'Sode no Shirayuki',
    descripcion: 'Shinigami que le transfiere sus poderes a Ichigo. Su zanpakuto de hielo es de los más elegantes de la serie.' },
  { id: '3', nombre: 'Renji Abarai', mundo: 'shinigami', calificacion: 4, imagenKey: 'renji',
    afiliacion: '6ª División (teniente)', zanpakuto: 'Zabimaru',
    descripcion: 'Teniente de la 6ª División y amigo de la infancia de Rukia. Su zanpakuto tiene forma de látigo segmentado.' },
  { id: '4', nombre: 'Byakuya Kuchiki', mundo: 'shinigami', calificacion: 5, imagenKey: 'byakuya',
    afiliacion: '6ª División (capitán)', zanpakuto: 'Senbonzakura',
    descripcion: 'Capitán de la 6ª División y hermano adoptivo de Rukia. Su bankai dispersa miles de pétalos como cuchillas.' },
  { id: '5', nombre: 'Toshiro Hitsugaya', mundo: 'shinigami', calificacion: 4, imagenKey: 'toshiro',
    afiliacion: '10ª División (capitán)', zanpakuto: 'Hyorinmaru',
    descripcion: 'El capitán más joven del Gotei 13. Maneja uno de los zanpakuto de hielo más poderosos.' },
  { id: '6', nombre: 'Kenpachi Zaraki', mundo: 'shinigami', calificacion: 5, imagenKey: 'kenpachi',
    afiliacion: '11ª División (capitán)', zanpakuto: 'Nozarashi',
    descripcion: 'Capitán de la 11ª División, obsesionado con la pelea. Fuerza bruta en estado puro.' },
  { id: '7', nombre: 'Kisuke Urahara', mundo: 'shinigami', calificacion: 5, imagenKey: 'urahara',
    afiliacion: 'Ex-capitán 12ª División', zanpakuto: 'Benihime',
    descripcion: 'Ex-capitán y científico genial. Dueño de una tienda en el mundo humano y mentor clave de Ichigo.' },
  { id: '8', nombre: 'Orihime Inoue', mundo: 'humano', calificacion: 4, imagenKey: 'orihime',
    afiliacion: 'Grupo de Ichigo',
    descripcion: 'Humana con los Shun Shun Rikka, capaces de rechazar eventos y curar heridas imposibles.' },
  { id: '9', nombre: 'Yasutora Sado', mundo: 'humano', calificacion: 4, imagenKey: 'chad',
    afiliacion: 'Grupo de Ichigo',
    descripcion: 'Apodado Chad. Humano de fuerza descomunal; sus brazos desarrollan poderes de tipo hollow.' },
  { id: '10', nombre: 'Uryu Ishida', mundo: 'quincy', calificacion: 4, imagenKey: 'uryu',
    afiliacion: 'Quincy',
    descripcion: 'El último Quincy de la línea original. Arquero espiritual y a la vez rival y aliado de Ichigo.' },
  { id: '11', nombre: 'Grimmjow Jaegerjaquez', mundo: 'espada', calificacion: 5, imagenKey: 'grimmjow',
    afiliacion: 'Sexta Espada',
    descripcion: 'Arrancar feroz y orgulloso. Su resurrección "Pantera" lo convierte en un depredador letal.' },
  { id: '12', nombre: 'Ulquiorra Cifer', mundo: 'espada', calificacion: 5, imagenKey: 'ulquiorra',
    afiliacion: 'Cuarta Espada',
    descripcion: 'Arrancar frío y nihilista. El único en alcanzar una segunda etapa de resurrección.' },
  { id: '13', nombre: 'Coyote Starrk', mundo: 'espada', calificacion: 4, imagenKey: 'starrk',
    afiliacion: 'Primera Espada',
    descripcion: 'El Espada más fuerte por número. Nació de una soledad tan grande que se dividió en dos seres.' },
  { id: '14', nombre: 'Shinji Hirako', mundo: 'visored', calificacion: 4, imagenKey: 'shinji',
    afiliacion: 'Visored / Ex-capitán 5ª División', zanpakuto: 'Sakanade',
    descripcion: 'Líder de los Visored. Su zanpakuto invierte la percepción de arriba/abajo e izquierda/derecha del rival.' },
];
