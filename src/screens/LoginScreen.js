import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { theme } from '../styles/theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Text style={styles.logo}>SENAC PRISMA</Text>
        <Text style={styles.subtitle}>Portal de Avaliações</Text>

        <InputField label="E-mail" value={email} onChangeText={setEmail} placeholder="Digite seu e-mail" />
        <InputField label="Senha" value={senha} onChangeText={setSenha} placeholder="Digite sua senha" secureTextEntry />

        <PrimaryButton title="Acessar como Aluno" onPress={() => navigation.navigate('HomeAluno')} />
        <PrimaryButton title="Acessar como Professor" variant="secondary" onPress={() => navigation.navigate('PainelProfessor')} style={{ marginTop: 10 }} />

        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={{ marginTop: 30 }}>
          <Text style={styles.link}>Não tem uma conta? Cadastre-se aqui</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25
  },
  logo: {
    color: theme.colors.white,
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center'
  },
  subtitle: {
    color: theme.colors.accent,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: 'bold'
  },
  link: {
    color: '#8EC3FF',
    textAlign: 'center'
  }
});