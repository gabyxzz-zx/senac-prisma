import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../styles/theme';
import { getStatusColor } from '../utils/helpers';

export default function StatusBadge({ status }) {
  return (
    <View style={[styles.badge, { backgroundColor: getStatusColor(status) }]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  text: {
    color: theme.colors.white,
    fontWeight: '700',
  },
});