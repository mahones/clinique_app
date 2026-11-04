import { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSQLiteContext } from 'expo-sqlite';
import { SafeAreaView } from 'react-native-safe-area-context';
import PatientCard from '../components/PatientCard';
import AppButton from '../components/AppButton';
import { getAllPatients } from '../repositories/patientsRepository';
import { colors } from '../theme/colors';
import type { Patient, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'PatientList'>;

export default function PatientListScreen({ navigation }: Props) {
  const db = useSQLiteContext();
  const [patients, setPatients] = useState<Patient[]>([]);

  // Recharge la liste à chaque fois que l'écran redevient visible
  // (après un ajout, une modification ou une suppression).
  useFocusEffect(
    useCallback(() => {
      getAllPatients(db).then(setPatients);
    }, [db])
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <Text style={styles.title}>Patients</Text>
        <Text style={styles.subtitle}>
          {patients.length} patient{patients.length > 1 ? 's' : ''} suivi{patients.length > 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={patients}
        keyExtractor={(p) => String(p.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <PatientCard patient={item} onPress={() => navigation.navigate('PatientDetail', { id: item.id })} />
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aucun patient pour le moment.</Text>}
      />

      {/* Action principale fixée en bas, dans la zone du pouce */}
      <View style={styles.footer}>
        <AppButton title="Ajouter un patient" onPress={() => navigation.navigate('AddPatient')} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 8 },
  title: { fontSize: 30, fontWeight: '800', color: colors.text },
  subtitle: { fontSize: 15, color: colors.textMuted },
  list: { paddingHorizontal: 16, paddingTop: 8 },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: 40, fontSize: 16 },
  footer: { padding: 16 },
});
