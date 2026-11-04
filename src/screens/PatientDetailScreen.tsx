import { useEffect, useState } from 'react';
import { View, Text, ScrollView, KeyboardAvoidingView, Platform, Alert, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSQLiteContext } from 'expo-sqlite';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormField from '../components/FormField';
import StatusSelector from '../components/StatusSelector';
import AppButton from '../components/AppButton';
import ConfirmSheet from '../components/ConfirmSheet';
import { getPatientById, updatePatient, deletePatient } from '../repositories/patientsRepository';
import { colors } from '../theme/colors';
import type { Patient, RootStackParamList, Statut } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'PatientDetail'>;

export default function PatientDetailScreen({ route, navigation }: Props) {
  const { id } = route.params;
  const db = useSQLiteContext();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [traitement, setTraitement] = useState('');
  const [statut, setStatut] = useState<Statut>('en traitement');
  const [error, setError] = useState('');
  const [confirmVisible, setConfirmVisible] = useState(false);

  useEffect(() => {
    getPatientById(db, id).then((p) => {
      if (!p) {
        navigation.goBack();
        return;
      }
      setPatient(p);
      setTraitement(p.traitement);
      setStatut(p.statut);
    });
  }, [db, id, navigation]);

  async function handleSave() {
    if (!traitement.trim()) {
      setError('Veuillez indiquer le traitement.');
      return;
    }
    try {
      await updatePatient(db, id, { traitement: traitement.trim(), statut });
      navigation.goBack();
    } catch {
      Alert.alert('Erreur', 'Impossible de modifier le patient.');
    }
  }

  async function handleDelete() {
    setConfirmVisible(false);
    try {
      await deletePatient(db, id);
      navigation.goBack();
    } catch {
      Alert.alert('Erreur', 'Impossible de supprimer le patient.');
    }
  }

  if (!patient) return null;

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.name}>{patient.nom}</Text>
          <Text style={styles.age}>{patient.age} ans</Text>

          <Text style={styles.label}>Motif de visite</Text>
          <Text style={styles.motif}>{patient.motif}</Text>

          <FormField
            label="Traitement"
            value={traitement}
            onChangeText={(t) => {
              setTraitement(t);
              setError('');
            }}
            error={error}
          />
          <StatusSelector value={statut} onChange={setStatut} />
        </ScrollView>

        <View style={styles.footer}>
          <AppButton title="Enregistrer les modifications" onPress={handleSave} />
          <AppButton title="Supprimer le patient" variant="danger" onPress={() => setConfirmVisible(true)} />
        </View>
      </KeyboardAvoidingView>

      <ConfirmSheet
        visible={confirmVisible}
        title="Supprimer ce patient ?"
        message={`Le dossier de ${patient.nom} sera définitivement supprimé.`}
        confirmLabel="Oui, supprimer"
        onConfirm={handleDelete}
        onCancel={() => setConfirmVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16 },
  name: { fontSize: 28, fontWeight: '800', color: colors.text },
  age: { fontSize: 16, color: colors.textMuted, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 6 },
  motif: { fontSize: 16, color: colors.text, marginBottom: 16 },
  footer: { padding: 16, gap: 10 },
});
