import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../styles/theme';

export default function InfoCard({ title, value, subtitle }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
  },
  title: {
    color: '#CFE0FF',
    fontSize: 15,
    fontWeight: '700',
  },
  value: {
    color: theme.colors.white,
    fontSize: 30,
    fontWeight: '800',
    marginTop: 8,
  },
  subtitle: {
    color: theme.colors.muted,
    marginTop: 6,
  },
});