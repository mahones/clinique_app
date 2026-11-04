import { useState } from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, Alert, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSQLiteContext } from 'expo-sqlite';
import { SafeAreaView } from 'react-native-safe-area-context';
import FormField from '../components/FormField';
import StatusSelector from '../components/StatusSelector';
import AppButton from '../components/AppButton';
import { addPatient } from '../repositories/patientsRepository';
import { validatePatient, type FormErrors } from '../utils/validation';
import { colors } from '../theme/colors';
import type { PatientForm, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddPatient'>;

export default function AddPatientScreen({ navigation }: Props) {
  const db = useSQLiteContext();
  const [form, setForm] = useState<PatientForm>({
    nom: '',
    age: '',
    motif: '',
    traitement: '',
    statut: 'en traitement',
  });
  const [errors, setErrors] = useState<FormErrors>({});

  // Renvoie une fonction qui met à jour un seul champ du formulaire.
  const setField =
    <K extends keyof PatientForm>(key: K) =>
    (value: PatientForm[K]) =>
      setForm((f) => ({ ...f, [key]: value }));

  async function handleSave() {
    const found = validatePatient(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      await addPatient(db, {
        nom: form.nom.trim(),
        age: Number(form.age),
        motif: form.motif.trim(),
        traitement: form.traitement.trim(),
        statut: form.statut,
      });
      navigation.goBack();
    } catch (e) {
      console.error('addPatient a échoué :', e);
      Alert.alert('Erreur', `Impossible d'enregistrer le patient.\n${e instanceof Error ? e.message : ''}`);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
          <FormField label="Nom" placeholder="Kossi Mensah" value={form.nom} onChangeText={setField('nom')} error={errors.nom} />
          <FormField
            label="Âge"
            placeholder="34"
            keyboardType="number-pad"
            value={form.age}
            onChangeText={setField('age')}
            error={errors.age}
          />
          <FormField label="Motif de visite" placeholder="Paludisme" value={form.motif} onChangeText={setField('motif')} error={errors.motif} />
          <FormField
            label="Traitement"
            placeholder="Artéméther, 3 jours"
            value={form.traitement}
            onChangeText={setField('traitement')}
            error={errors.traitement}
          />
          <StatusSelector value={form.statut} onChange={setField('statut')} />
        </ScrollView>

        <View style={styles.footer}>
          <AppButton title="Enregistrer" onPress={handleSave} />
          <AppButton title="Annuler" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  form: { padding: 16 },
  footer: { padding: 16, gap: 10 },
});
