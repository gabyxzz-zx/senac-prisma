import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { theme } from '../styles/theme';

export default function AppHeader({ title, subtitle = 'Sistema de Avaliação Diagnóstica SENAC', showBack = false, onBack }) {
  return (
    <View>
      <View style={styles.top}>
        <Text style={styles.logo}>SENAC PRISMA</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={styles.orangeLine} />
      <View style={styles.titleRow}>
        {showBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={22} color={theme.colors.white} />
          </TouchableOpacity>
        ) : null}
        <Text style={styles.title}>{title}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: {
    paddingTop: 54,
    paddingBottom: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(9,60,129,0.95)',
  },
  logo: {
    color: theme.colors.white,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#BFD3F7',
    fontSize: 13,
    marginTop: 4,
  },
  orangeLine: {
    height: 3,
    backgroundColor: theme.colors.accent,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  backButton: {
    marginRight: 12,
  },
  title: {
    color: theme.colors.white,
    fontSize: 20,
    fontWeight: '700',
  },
});