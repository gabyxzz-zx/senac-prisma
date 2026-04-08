import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { theme } from '../styles/theme';

export default function PerfilInstrutorScreen({ navigation }) {
  const [nome, setNome] = useState('Carlos Ferreira');
  const [email, setEmail] = useState('carlos.ferreira@senac.br');
  const [tipo] = useState('Instrutor');

  return (
    <ScreenContainer>
      <AppHeader title="Perfil do Instrutor" showBack onBack={() => navigation.goBack()} />

      <View style={styles.card}>
        <InputField label="Nome Completo" placeholder="Nome" value={nome} onChangeText={setNome} />
        <InputField label="E-mail" placeholder="Email" value={email} onChangeText={setEmail} />
        <InputField label="Tipo de Usuário" placeholder="Tipo" value={tipo} editable={false} />

        <PrimaryButton title="Salvar" icon="log-in-outline" onPress={() => Alert.alert('Perfil', 'Alterações salvas com sucesso.')} />
        <PrimaryButton title="Encerrar Sessão" icon="power-outline" variant="danger" style={styles.logout} onPress={() => navigation.navigate('Login')} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 20,
    backgroundColor: theme.colors.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
  },
  logout: {
    marginTop: 12,
  },
});