import { Pressable, Text, StyleSheet } from 'react-native';
import StatusBadge from './StatusBadge';
import { colors, MIN_TOUCH } from '../theme/colors';
import type { Patient } from '../types';

interface Props {
  patient: Patient;
  onPress: () => void;
}

// Une carte par patient dans la liste.
export default function PatientCard({ patient, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
    >
      <Text style={styles.name}>{patient.nom}</Text>
      <Text style={styles.sub}>
        {patient.motif} · {patient.age} ans
      </Text>
      <StatusBadge statut={patient.statut} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: MIN_TOUCH,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    gap: 4,
  },
  name: { fontSize: 18, fontWeight: '700', color: colors.text },
  sub: { fontSize: 14, color: colors.textMuted, marginBottom: 6 },
});
