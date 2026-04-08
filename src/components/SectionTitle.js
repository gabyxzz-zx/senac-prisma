import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../styles/theme';

export default function SectionTitle({ title, rightText }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {rightText ? <Text style={styles.right}>{rightText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '800',
  },
  right: {
    color: '#8EC3FF',
    fontWeight: '700',
  },
});