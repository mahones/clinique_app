import { View, Text, Pressable, StyleSheet } from 'react-native';
import AppButton from './AppButton';
import { colors } from '../theme/colors';

interface Props {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

// Fenêtre de confirmation affichée en bas de l'écran (utilisée pour la suppression).
// Volontairement dessinée dans l'écran (et non via <Modal>) : un Modal natif peut rester
// accroché sur Android quand on quitte l'écran au même moment et bloquer les touches
// de l'écran suivant (ex. impossible d'enregistrer un nouveau patient après une suppression).
export default function ConfirmSheet({ visible, title, message, confirmLabel, onConfirm, onCancel }: Props) {
  if (!visible) return null;

  return (
    <View style={styles.overlay}>
      <Pressable style={styles.backdrop} onPress={onCancel} />
      <View style={styles.sheet}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
        <View style={styles.actions}>
          <AppButton title={confirmLabel} variant="primary" onPress={onConfirm} />
          <AppButton title="Annuler" variant="secondary" onPress={onCancel} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'flex-end', zIndex: 10, elevation: 10 },
  backdrop: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.45)' },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    paddingBottom: 28,
    gap: 8,
  },
  title: { fontSize: 20, fontWeight: '800', color: colors.text },
  message: { fontSize: 15, color: colors.textMuted, marginBottom: 12 },
  actions: { gap: 10 },
});
