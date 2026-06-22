// ---------------------------------------------------------------------------
// components/DetallePersonaje.js
// Modal de DETALLE (solo lectura): ficha completa del personaje seleccionado.
// ---------------------------------------------------------------------------
import { Modal, View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MUNDOS, fuenteImagen } from '../data/personajes';

// Fila reutilizable etiqueta + valor (se renderiza condicionalmente si hay dato).
function Dato({ etiqueta, valor }) {
  return (
    <View style={styles.dato}>
      <Text style={styles.datoEtiqueta}>{etiqueta}</Text>
      <Text style={styles.datoValor}>{valor}</Text>
    </View>
  );
}

export default function DetallePersonaje({ personaje, onCerrar, onEliminar }) {
  const visible = !!personaje;
  const m = personaje
    ? (MUNDOS.find((x) => x.id === personaje.mundo) ?? { label: personaje.mundo, color: '#6B7280' })
    : null;

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onCerrar}>
      <View style={styles.fondo}>
        <View style={styles.modal}>
          {personaje && (
            <ScrollView contentContainerStyle={styles.scroll}>
              <Image source={fuenteImagen(personaje)} style={styles.portada} />

              <Text style={styles.nombre}>{personaje.nombre}</Text>

              <View style={[styles.badge, { backgroundColor: m.color }]}>
                <Text style={styles.badgeText}>{m.label}</Text>
              </View>

              <Text style={styles.estrellas}>
                {'★'.repeat(personaje.calificacion)}{'☆'.repeat(5 - personaje.calificacion)}
                <Text style={styles.estrellasNum}>  {personaje.calificacion}/5</Text>
              </Text>

              {personaje.afiliacion ? <Dato etiqueta="Afiliación" valor={personaje.afiliacion} /> : null}
              {personaje.zanpakuto ? <Dato etiqueta="Zanpakutō" valor={personaje.zanpakuto} /> : null}

              <Text style={styles.label}>Descripción</Text>
              <Text style={styles.descripcion}>{personaje.descripcion}</Text>

              <View style={styles.botones}>
                <Pressable
                  style={[styles.btn, styles.btnEliminar]}
                  onPress={() => { onCerrar(); onEliminar(personaje); }}
                >
                  <Text style={styles.btnTextEliminar}>Eliminar</Text>
                </Pressable>
                <Pressable style={[styles.btn, styles.btnCerrar]} onPress={onCerrar}>
                  <Text style={styles.btnTextCerrar}>Cerrar</Text>
                </Pressable>
              </View>
            </ScrollView>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#0F172A', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '92%' },
  scroll: { padding: 20 },
  portada: { width: '100%', height: 230, borderRadius: 14, backgroundColor: '#334155', marginBottom: 14 },
  nombre: { color: '#F8FAFC', fontSize: 24, fontWeight: '800' },
  badge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 6, marginTop: 8 },
  badgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  estrellas: { color: '#FACC15', fontSize: 20, marginTop: 12 },
  estrellasNum: { color: '#94A3B8', fontSize: 14, fontWeight: '600' },
  dato: {
    flexDirection: 'row', justifyContent: 'space-between', marginTop: 12,
    borderBottomWidth: 1, borderBottomColor: '#1E293B', paddingBottom: 8,
  },
  datoEtiqueta: { color: '#94A3B8', fontSize: 14, fontWeight: '600' },
  datoValor: { color: '#F1F5F9', fontSize: 14, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  label: { color: '#94A3B8', fontSize: 13, fontWeight: '600', marginTop: 18, marginBottom: 4 },
  descripcion: { color: '#CBD5E1', fontSize: 15, lineHeight: 22 },
  botones: { flexDirection: 'row', gap: 12, marginTop: 24 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnEliminar: { backgroundColor: '#7F1D1D' },
  btnCerrar: { backgroundColor: '#F97316' },
  btnTextEliminar: { color: '#FCA5A5', fontSize: 15, fontWeight: '700' },
  btnTextCerrar: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
