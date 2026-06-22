// ---------------------------------------------------------------------------
// components/FormularioPersonaje.js
// Modal de ALTA: formulario controlado con validación de campos obligatorios.
// ---------------------------------------------------------------------------
import { useState } from 'react';
import { Modal, View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { MUNDOS } from '../data/personajes';

// Estado inicial vacío (lo reusamos para resetear el form al cerrar).
const FORM_VACIO = { nombre: '', mundo: '', calificacion: 0, descripcion: '', imagenUrl: '' };

export default function FormularioPersonaje({ visible, onCerrar, onGuardar }) {
  const [form, setForm] = useState(FORM_VACIO);
  const [error, setError] = useState('');

  // Actualiza UN campo del objeto form de forma inmutable.
  const setCampo = (campo, valor) => setForm((prev) => ({ ...prev, [campo]: valor }));

  const cerrar = () => {
    setForm(FORM_VACIO);
    setError('');
    onCerrar();
  };

  const guardar = () => {
    // VALIDACIÓN: no se permiten campos vacíos (consigna).
    if (!form.nombre.trim() || !form.descripcion.trim() || !form.imagenUrl.trim()) {
      setError('Completá nombre, descripción e imagen.');
      return;
    }
    if (!form.mundo) { setError('Elegí un mundo.'); return; }
    if (form.calificacion < 1) { setError('Asigná al menos una estrella.'); return; }

    onGuardar({
      nombre: form.nombre.trim(),
      mundo: form.mundo,
      calificacion: form.calificacion,
      descripcion: form.descripcion.trim(),
      imagenUrl: form.imagenUrl.trim(),
    });
    cerrar();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={cerrar}>
      <View style={styles.fondo}>
        <View style={styles.modal}>
          <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
            <Text style={styles.titulo}>Nuevo personaje</Text>

            {/* NOMBRE */}
            <Text style={styles.label}>Nombre</Text>
            <TextInput
              style={styles.input}
              placeholder="Ej: Kenpachi Zaraki"
              placeholderTextColor="#64748B"
              value={form.nombre}
              onChangeText={(t) => setCampo('nombre', t)}
            />

            {/* MUNDO — selector de chips (.map con flexWrap: colección pequeña y fija) */}
            <Text style={styles.label}>Mundo</Text>
            <View style={styles.mundos}>
              {MUNDOS.map((m) => {
                const activo = form.mundo === m.id;
                return (
                  <Pressable
                    key={m.id}
                    onPress={() => setCampo('mundo', m.id)}
                    style={[styles.mundoChip, activo && { backgroundColor: m.color, borderColor: m.color }]}
                  >
                    <Text style={[styles.mundoText, activo && styles.mundoTextActivo]}>{m.label}</Text>
                  </Pressable>
                );
              })}
            </View>

            {/* CALIFICACIÓN — estrellas tappeables */}
            <Text style={styles.label}>Calificación</Text>
            <View style={styles.estrellasRow}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Pressable key={n} onPress={() => setCampo('calificacion', n)} hitSlop={6}>
                  <Text style={styles.estrella}>{n <= form.calificacion ? '★' : '☆'}</Text>
                </Pressable>
              ))}
            </View>

            {/* DESCRIPCIÓN */}
            <Text style={styles.label}>Descripción</Text>
            <TextInput
              style={[styles.input, styles.inputMulti]}
              placeholder="Breve descripción del personaje"
              placeholderTextColor="#64748B"
              value={form.descripcion}
              onChangeText={(t) => setCampo('descripcion', t)}
              multiline
            />

            {/* URL DE IMAGEN */}
            <Text style={styles.label}>URL de imagen (portada)</Text>
            <TextInput
              style={styles.input}
              placeholder="https://..."
              placeholderTextColor="#64748B"
              value={form.imagenUrl}
              onChangeText={(t) => setCampo('imagenUrl', t)}
              autoCapitalize="none"
              keyboardType="url"
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <View style={styles.botones}>
              <Pressable style={[styles.btn, styles.btnCancelar]} onPress={cerrar}>
                <Text style={styles.btnTextCancelar}>Cancelar</Text>
              </Pressable>
              <Pressable style={[styles.btn, styles.btnGuardar]} onPress={guardar}>
                <Text style={styles.btnTextGuardar}>Guardar</Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#0F172A', borderTopLeftRadius: 20, borderTopRightRadius: 20, maxHeight: '90%' },
  scroll: { padding: 20 },
  titulo: { color: '#F8FAFC', fontSize: 20, fontWeight: '800', marginBottom: 8 },
  label: { color: '#94A3B8', fontSize: 13, fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: {
    backgroundColor: '#1E293B', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10,
    color: '#F1F5F9', fontSize: 15, borderWidth: 1, borderColor: '#334155',
  },
  inputMulti: { minHeight: 70, textAlignVertical: 'top' },
  mundos: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  mundoChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1, borderColor: '#334155' },
  mundoText: { color: '#CBD5E1', fontSize: 13, fontWeight: '600' },
  mundoTextActivo: { color: '#FFFFFF' },
  estrellasRow: { flexDirection: 'row', gap: 6 },
  estrella: { color: '#FACC15', fontSize: 30 },
  error: { color: '#F87171', fontSize: 13, marginTop: 12 },
  botones: { flexDirection: 'row', gap: 12, marginTop: 20 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center' },
  btnCancelar: { backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155' },
  btnGuardar: { backgroundColor: '#F97316' },
  btnTextCancelar: { color: '#CBD5E1', fontSize: 15, fontWeight: '700' },
  btnTextGuardar: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});
