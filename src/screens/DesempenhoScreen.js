import { StyleSheet, Text, View } from "react-native";
import AppHeader from "../components/AppHeader";
import InfoCard from "../components/InfoCard";
import ScreenContainer from "../components/ScreenContainer";
import SectionTitle from "../components/SectionTitle";
import { metricasIndividuaisAluno } from "../data/mockData";
import { theme } from "../styles/theme";

export default function Desempenho({ navigation }) {
  return (
    <ScreenContainer>
      <AppHeader title="Meu Desempenho" showBack onBack={() => navigation.goBack()} />

      <View style={styles.wrapper}>
        <View style={styles.row}>
          <InfoCard title="Média Geral" value="7.8" subtitle="+15% este mês" />
          <InfoCard title="Presença" value="92%" />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Áreas de Atenção" />
          <View style={styles.card}>
            {metricasIndividuaisAluno.pontosMelhoria.map((item, index) => (
              <View key={index} style={styles.topicRow}>
                <View style={[styles.dot, { backgroundColor: theme.colors.accent }]} />
                <Text style={styles.topicText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Meus Pontos Fortes" />
          <View style={styles.card}>
            {metricasIndividuaisAluno.pontosFortes.map((item, index) => (
              <View key={index} style={styles.topicRow}>
                <View style={[styles.dot, { backgroundColor: '#4ADE80' }]} />
                <Text style={styles.topicText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  section: {
    marginBottom: 24,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  topicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  topicText: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '500',
  },
});