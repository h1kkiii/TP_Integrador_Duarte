// ---------------------------------------------------------------------------
// App.js
// Componente raíz: pantalla principal, filtros, lista y orquestación de modales.
// ---------------------------------------------------------------------------
import { useState } from 'react';
import { View, Text, Image, FlatList, Pressable, StyleSheet, Alert } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { MUNDOS, fuenteImagen } from './data/personajes';
import { useCharacters } from './hooks/useCharacters';
import FormularioPersonaje from './components/FormularioPersonaje';
import DetallePersonaje from './components/DetallePersonaje';

// Chips de filtro: "Todos" + cada mundo.
const CHIPS = [{ id: 'todos', label: 'Todos', color: '#374151' }, ...MUNDOS];

export default function App() {
  const { personajes, cargando, agregarPersonaje, eliminarPersonaje } = useCharacters();
  const [mundoActivo, setMundoActivo] = useState('todos');   // filtro activo
  const [modalVisible, setModalVisible] = useState(false);   // visibilidad del alta
  const [seleccionado, setSeleccionado] = useState(null);    // personaje abierto en el detalle

  // Filtrado reactivo: cambiar el estado vuelve a renderizar la lista filtrada.
  const visibles =
    mundoActivo === 'todos' ? personajes : personajes.filter((p) => p.mundo === mundoActivo);

  const datosMundo = (id) => MUNDOS.find((m) => m.id === id) ?? { label: id, color: '#6B7280' };

  const confirmarEliminar = (item) => {
    Alert.alert('Eliminar personaje', `¿Seguro que querés eliminar a ${item.nombre}?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => eliminarPersonaje(item.id) },
    ]);
  };

  // Chip de filtro (Pressable).
  const renderChip = ({ item }) => {
    const activo = mundoActivo === item.id;
    return (
      <Pressable
        onPress={() => setMundoActivo(item.id)}
        style={[styles.chip, activo && { backgroundColor: item.color, borderColor: item.color }]}
      >
        <Text style={[styles.chipText, activo && styles.chipTextActivo]}>{item.label}</Text>
      </Pressable>
    );
  };

  // Tarjeta de personaje: al tocarla abre el detalle; la X elimina.
  const renderItem = ({ item }) => {
    const m = datosMundo(item.mundo);
    return (
      <Pressable
        style={({ pressed }) => [styles.card, pressed && { opacity: 0.85 }]}
        onPress={() => setSeleccionado(item)}
      >
        <Image source={fuenteImagen(item)} style={styles.portada} />
        <View style={styles.info}>
          <Text style={styles.nombre}>{item.nombre}</Text>
          <View style={[styles.badge, { backgroundColor: m.color }]}>
            <Text style={styles.badgeText}>{m.label}</Text>
          </View>
          <Text style={styles.estrellas}>
            {'★'.repeat(item.calificacion)}{'☆'.repeat(5 - item.calificacion)}
          </Text>
          <Text style={styles.descripcion} numberOfLines={2}>{item.descripcion}</Text>
        </View>
        <Pressable style={styles.borrar} onPress={() => confirmarEliminar(item)} hitSlop={8}>
          <Text style={styles.borrarText}>✕</Text>
        </Pressable>
      </Pressable>
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <StatusBar style="light" />

        <View style={styles.header}>
          <Text style={styles.titulo}>Catálogo Bleach</Text>
          <Text style={styles.subtitulo}>{visibles.length} personaje(s)</Text>
        </View>

        {/* Filtros: FlatList horizontal (también evita .map en ScrollView) */}
        <FlatList
          data={CHIPS}
          renderItem={renderChip}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtros}
          contentContainerStyle={styles.filtrosContent}
        />

        {/* Lista principal: FlatList con renderizado perezoso y reciclaje de celdas */}
        <FlatList
          data={visibles}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.lista}
          ListEmptyComponent={
            <Text style={styles.vacio}>
              {cargando ? 'Cargando…' : 'No hay personajes en este mundo.'}
            </Text>
          }
        />

        {/* Botón flotante para agregar */}
        <Pressable style={styles.fab} onPress={() => setModalVisible(true)}>
          <Text style={styles.fabText}>+</Text>
        </Pressable>

        {/* Modales */}
        <FormularioPersonaje
          visible={modalVisible}
          onCerrar={() => setModalVisible(false)}
          onGuardar={agregarPersonaje}
        />

        <DetallePersonaje
          personaje={seleccionado}
          onCerrar={() => setSeleccionado(null)}
          onEliminar={confirmarEliminar}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#0B1120' },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  titulo: { color: '#F8FAFC', fontSize: 26, fontWeight: '800' },
  subtitulo: { color: '#94A3B8', fontSize: 13, marginTop: 2 },

  filtros: { maxHeight: 48, flexGrow: 0 },
  filtrosContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  chip: {
    paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999,
    borderWidth: 1, borderColor: '#334155', backgroundColor: 'transparent',
  },
  chipText: { color: '#CBD5E1', fontSize: 13, fontWeight: '600' },
  chipTextActivo: { color: '#FFFFFF' },

  lista: { padding: 16, paddingBottom: 96, gap: 12 },
  card: {
    flexDirection: 'row', backgroundColor: '#1E293B', borderRadius: 14,
    padding: 12, gap: 12, alignItems: 'center',
  },
  portada: { width: 72, height: 72, borderRadius: 10, backgroundColor: '#334155' },
  info: { flex: 1, gap: 4 },
  nombre: { color: '#F1F5F9', fontSize: 16, fontWeight: '700' },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6 },
  badgeText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  estrellas: { color: '#FACC15', fontSize: 14 },
  descripcion: { color: '#94A3B8', fontSize: 13 },
  vacio: { color: '#64748B', textAlign: 'center', marginTop: 40 },

  borrar: { alignSelf: 'flex-start', padding: 4 },
  borrarText: { color: '#64748B', fontSize: 18, fontWeight: '700' },

  fab: {
    position: 'absolute', right: 20, bottom: 28,
    width: 56, height: 56, borderRadius: 28, backgroundColor: '#F97316',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 6, shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  fabText: { color: '#FFFFFF', fontSize: 30, fontWeight: '700', marginTop: -2 },
});
