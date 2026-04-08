import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { theme } from '../styles/theme';

export default function CadastroScreen({ navigation }) {
  const [tipoUsuario, setTipoUsuario] = useState('Aluno');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [curso, setCurso] = useState('');
  const [unidade, setUnidade] = useState('');

  const handleCadastro = () => {
    if (!nome || !email || !curso || !unidade) {
      Alert.alert('Campos obrigatórios', 'Preencha todos os campos para cadastrar.');
      return;
    }

    Alert.alert('Cadastro simulado', 'Frontend pronto. O backend depois que lute também.');
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <AppHeader title="Cadastro" showBack onBack={() => navigation.goBack()} />

      <View style={styles.wrapper}>
        <Text style={styles.label}>Tipo de Usuário</Text>
        <View style={styles.fakeSelect}>
          <Text style={styles.fakeSelectText}>{tipoUsuario}</Text>
          <TouchableOpacity onPress={() => setTipoUsuario(tipoUsuario === 'Aluno' ? 'Instrutor' : 'Aluno')}>
            <Text style={styles.changeText}>Trocar</Text>
          </TouchableOpacity>
        </View>

        <InputField label="Nome Completo" placeholder="Digite seu nome completo" value={nome} onChangeText={setNome} />
        <InputField label="Email" placeholder="Digite seu email" value={email} onChangeText={setEmail} />
        <InputField label="Curso" placeholder="Selecione ou digite o curso" value={curso} onChangeText={setCurso} />
        <InputField label="Unidade SENAC" placeholder="Selecione sua unidade" value={unidade} onChangeText={setUnidade} />

        <View style={styles.actions}>
          <PrimaryButton title="Cadastrar" icon="person-add" onPress={handleCadastro} style={styles.actionBtn} />
          <PrimaryButton title="Voltar" icon="arrow-back" variant="secondary" onPress={() => navigation.goBack()} style={styles.actionBtn} />
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 20,
  },
  label: {
    color: theme.colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  fakeSelect: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.input,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },
  fakeSelectText: {
    color: theme.colors.white,
    fontSize: 15,
  },
  changeText: {
    color: theme.colors.accent,
    fontWeight: '700',
  },
  actions: {
    marginTop: 10,
  },
  actionBtn: {
    marginBottom: 12,
  },
});
