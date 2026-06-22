// ---------------------------------------------------------------------------
// hooks/useCharacters.js
// Custom hook: estado de la lista + persistencia local (CRUD parcial).
// ---------------------------------------------------------------------------
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PERSONAJES_SEED } from '../data/personajes';

// Clave versionada: subir el sufijo (_v2 -> _v3) fuerza un re-seed limpio
// cuando cambia el formato de los datos semilla, evitando datos viejos cacheados.
const STORAGE_KEY = '@bleach_catalogo_v3';

export function useCharacters() {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);

  // EFECTO 1 — INICIALIZACIÓN (deps = []): corre una sola vez al montar.
  // Lee de AsyncStorage; si no hay nada guardado, usa los datos semilla.
  useEffect(() => {
    (async () => {
      try {
        const guardado = await AsyncStorage.getItem(STORAGE_KEY);
        setPersonajes(guardado !== null ? JSON.parse(guardado) : PERSONAJES_SEED);
      } catch (e) {
        console.error('Error cargando personajes:', e);
        setPersonajes(PERSONAJES_SEED);
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  // EFECTO 2 — SINCRONIZACIÓN (deps = [personajes]): corre ante cada cambio.
  // Persiste automáticamente. La guarda evita pisar el storage durante la carga.
  useEffect(() => {
    if (cargando) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(personajes))
      .catch((e) => console.error('Error guardando personajes:', e));
  }, [personajes, cargando]);

  // Actualizaciones INMUTABLES: devolvemos arreglos nuevos para que React
  // detecte el cambio por referencia y re-renderice.
  const agregarPersonaje = (nuevo) => {
    setPersonajes((prev) => [{ ...nuevo, id: Date.now().toString() }, ...prev]);
  };

  const eliminarPersonaje = (id) => {
    setPersonajes((prev) => prev.filter((p) => p.id !== id));
  };

  return { personajes, cargando, agregarPersonaje, eliminarPersonaje };
}
