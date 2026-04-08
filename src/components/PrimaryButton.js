import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../styles/theme';

export default function PrimaryButton({ title, onPress, icon, variant = 'primary', style }) {
  const isSecondary = variant === 'secondary';
  const isDanger = variant === 'danger';

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={[
        styles.button,
        isSecondary && styles.secondary,
        isDanger && styles.danger,
        style,
      ]}
      onPress={onPress}
    >
      <View style={styles.inner}>
        {icon ? <Ionicons name={icon} size={18} color={theme.colors.white} style={styles.icon} /> : null}
        <Text style={styles.text}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.shadow,
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 3,
  },
  secondary: {
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  danger: {
    backgroundColor: 'rgba(224,94,94,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(224,94,94,0.35)',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 8,
  },
  text: {
    color: theme.colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});