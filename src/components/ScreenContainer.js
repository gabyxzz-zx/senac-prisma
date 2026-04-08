import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { theme } from '../styles/theme';

export default function ScreenContainer({ children, scroll = true, contentStyle }) {
  const Content = scroll ? ScrollView : SafeAreaView;

  return (
    <LinearGradient colors={[theme.colors.primary, theme.colors.background]} style={styles.wrapper}>
      <Content
        style={styles.container}
        contentContainerStyle={[styles.content, contentStyle]}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </Content>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1 },
  container: { flex: 1 },
  content: { paddingBottom: 32 },
});