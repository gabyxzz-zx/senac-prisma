import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import SectionTitle from '../components/SectionTitle';
import { alunosDestaque, desempenhoTurma, medias } from '../data/mockData';
import { theme } from '../styles/theme';

export default function DesempenhoAlunosScreen({ navigation }) {
  return (
    <ScreenContainer>
      <AppHeader title="Desempenho dos Alunos" showBack onBack={() => navigation.goBack()} />

      <View style={styles.wrapper}>
        <SectionTitle title="Status das Atividades" />
        <View style={styles.statusCard}>
          <View style={styles.donut}>
            <View style={styles.donutInner}>
              <Text style={styles.donutText}>40%</Text>
            </View>
          </View>

          <View style={styles.legendArea}>
            <Text style={styles.legendItem}>🔵 Concluídas</Text>
            <Text style={[styles.legendPercent, { color: theme.colors.success }]}>40%</Text>
            <Text style={[styles.legendItem, { marginTop: 10 }]}>🟢 Pendentes</Text>
            <Text style={[styles.legendPercent, { color: '#45D1B1' }]}>60%</Text>
            <PrimaryButton title="Ver Detalhes" icon="log-in-outline" style={styles.detailsBtn} onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Maiores Dificuldades da Turma" />
          <View style={styles.difficultyCard}>
            {desempenhoTurma.topDificuldades.map((item, index) => (
              <View key={index} style={styles.badge}>
                <Text style={styles.badgeText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Média das Avaliações" />
          <View style={styles.avgCard}>
            {medias.map((item) => (
              <View key={item.disciplina} style={styles.progressRow}>
                <Text style={styles.progressLabel}>{item.disciplina}</Text>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${item.valor * 100}%` }]} />
                </View>
              </View>
            ))}
            <PrimaryButton title="Relatório Completo" variant="secondary" style={styles.bottomBtn} onPress={() => {}} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionTitle title="Acompanhamento por Aluno" />
          {alunosDestaque.map((aluno) => (
            <TouchableOpacity
              key={aluno.id}
              style={styles.studentCard}
              onPress={() => navigation.navigate('DetalheAluno', { aluno })}
            >
              <Text style={styles.studentName}>{aluno.nome}</Text>
              <View style={styles.studentStats}>
                <Text style={styles.studentMedia}>Média: {aluno.media}</Text>
                {aluno.alerta && <Text style={styles.alerta}>⚠️ Atenção</Text>}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.recentSection}>
          <SectionTitle title="Atividades Recentes" rightText="⬇️ Baixar" />
          <View style={styles.recentCard}>
            <Text style={styles.recentTitle}>Trabalho de História</Text>
            <Text style={styles.recentDate}>Enviado em: 24/04/2024</Text>
          </View>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
  },
  statusCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  donut: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#3F7AE0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 18,
  },
  donutInner: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutText: {
    color: theme.colors.white,
    fontSize: 28,
    fontWeight: '800',
  },
  legendArea: {
    flex: 1,
  },
  legendItem: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  legendPercent: {
    fontWeight: '800',
    fontSize: 28,
    marginTop: 4,
  },
  detailsBtn: {
    marginTop: 12,
  },
  avgCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 18,
    padding: 18,
  },
  progressRow: {
    marginBottom: 14,
  },
  progressLabel: {
    color: '#D9E7FF',
    fontSize: 16,
    marginBottom: 6,
  },
  progressBarBg: {
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#5DB9FF',
    borderRadius: 10,
  },
  bottomBtn: {
    alignSelf: 'flex-end',
    marginTop: 6,
  },
  recentSection: {
    marginTop: 26,
  },
  recentCard: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 16,
    padding: 16,
  },
  recentTitle: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  recentDate: {
    color: '#A6BCDF',
    marginTop: 6,
  },
  studentCard: {
    backgroundColor: theme.colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  studentName: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  studentStats: {
    alignItems: 'flex-end',
  },
  studentMedia: {
    color: '#8EC3FF',
    fontWeight: '700',
  },
  alerta: {
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 2,
  },
});