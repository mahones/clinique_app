import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import type { Statut } from '../types';

// Le statut est indiqué par la couleur ET par le texte (coche pour « guéri »).
export default function StatusBadge({ statut }: { statut: Statut }) {
  const healed = statut === 'guéri';
  return (
    <View style={[styles.badge, healed ? styles.healed : styles.treating]}>
      <Text style={[styles.text, { color: healed ? '#FFFFFF' : colors.primaryDark }]}>
        {healed ? '✓ Guéri' : 'En traitement'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4 },
  treating: { backgroundColor: colors.primarySoft },
  healed: { backgroundColor: colors.primary },
  text: { fontSize: 13, fontWeight: '700' },
});
