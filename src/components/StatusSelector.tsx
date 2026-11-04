import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, MIN_TOUCH } from '../theme/colors';
import type { Statut } from '../types';

export const STATUTS: Statut[] = ['en traitement', 'guéri'];

interface Props {
  value: Statut;
  onChange: (statut: Statut) => void;
}

// Choix du statut en un geste : deux grands boutons, avec une coche sur le choix actif.
export default function StatusSelector({ value, onChange }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Statut</Text>
      <View style={styles.row}>
        {STATUTS.map((s) => {
          const selected = value === s;
          return (
            <Pressable
              key={s}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              onPress={() => onChange(s)}
              style={[styles.option, selected && styles.optionSelected]}
            >
              <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                {selected ? '✓ ' : ''}
                {s === 'guéri' ? 'Guéri' : 'En traitement'}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 10 },
  option: {
    flex: 1,
    minHeight: MIN_TOUCH,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionSelected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  optionText: { fontSize: 15, fontWeight: '600', color: colors.text },
  optionTextSelected: { color: colors.primaryDark, fontWeight: '700' },
});
