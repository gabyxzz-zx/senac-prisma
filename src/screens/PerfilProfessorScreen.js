import { StyleSheet, Text, TextInput, View } from "react-native";
import AppHeader from "../components/AppHeader";
import PrimaryButton from "../components/PrimaryButton";
import ScreenContainer from "../components/ScreenContainer";
import { theme } from "../styles/theme";

export default function PerfilProfessorScreen({ navigation }) {
  return (
    <ScreenContainer>
      <AppHeader title="Perfil do Instrutor" showBack onBack={() => navigation.goBack()} />
      
      <View style={styles.form}>
        <Text style={styles.label}>Nome do Professor</Text>
        <TextInput style={styles.input} value="Carlos Alberto" editable={false} />

        <Text style={styles.label}>E-mail Institucional</Text>
        <TextInput style={styles.input} value="carlos.alberto@senac.com.br" editable={false} />

        <Text style={styles.label}>Especialidade</Text>
        <TextInput style={styles.input} value="Desenvolvimento de Sistemas" editable={false} />

        <PrimaryButton title="Editar Perfil" onPress={() => {}} style={{ marginTop: 20 }} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  form: {
    padding: 20,
  },
  label: {
    color: theme.colors.white,
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '600'
  },
  input: {
    backgroundColor: theme.colors.input,
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
    color: theme.colors.white,
    borderWidth: 1,
    borderColor: theme.colors.border
  }
});