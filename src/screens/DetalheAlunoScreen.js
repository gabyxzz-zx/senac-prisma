import { StyleSheet, Text, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import InfoCard from '../components/InfoCard';
import ScreenContainer from '../components/ScreenContainer';
import SectionTitle from '../components/SectionTitle';
import { metricasIndividuaisAluno } from '../data/mockData';
import { theme } from '../styles/theme';

export default function DetalheAlunoScreen({ route, navigation }) {
  const { aluno } = route.params;

  return (
    <ScreenContainer>
      <AppHeader 
        title={`Desempenho: ${aluno.nome}`} 
        showBack 
        onBack={() => navigation.goBack()} 
      />

      <View style={styles.wrapper}>
        <View style={styles.row}>
          <InfoCard title="Média Atual" value={aluno.media.toString()} />
          <InfoCard title="Frequência" value="85%" />
        </View>

        <View style={styles.section}>
          <SectionTitle title="Análise Pedagógica" />
          <View style={styles.card}>
            <Text style={styles.label}>Pontos Fortes:</Text>
            <View style={styles.topics}>
              {metricasIndividuaisAluno.pontosFortes.map((item, idx) => (
                <Text key={idx} style={styles.topic}>• {item}</Text>
              ))}
            </View>

            <Text style={[styles.label, { marginTop: 15 }]}>Necessita de Apoio:</Text>
            <View style={styles.topics}>
              {metricasIndividuaisAluno.pontosMelhoria.map((item, idx) => (
                <Text key={idx} style={[styles.topic, { color: theme.colors.accent }]}>• {item}</Text>
              ))}
            </View>
          </View>
        </View>

        {aluno.alerta && (
          <View style={styles.alertBox}>
            <Text style={styles.alertText}>
              Atenção: Este aluno apresenta desempenho abaixo da média da turma. Recomenda-se agendar uma tutoria de reforço.
            </Text>
          </View>
        )}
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
    marginBottom: 20,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    color: '#8EC3FF',
    fontWeight: '700',
    fontSize: 14,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  topic: {
    color: theme.colors.white,
    fontSize: 16,
    marginBottom: 4,
  },
  alertBox: {
    backgroundColor: 'rgba(255, 122, 0, 0.15)',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  alertText: {
    color: theme.colors.white,
    fontSize: 14,
    lineHeight: 20,
  },
});