import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppHeader from '../components/AppHeader';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import ScreenContainer from '../components/ScreenContainer';
import { theme } from '../styles/theme';

export default function AdicionarAvaliacaoScreen({ navigation }) {
  const [titulo, setTitulo] = useState('Prova de Matemática');
  const [descricao, setDescricao] = useState('');
  const [arquivo, setArquivo] = useState(null);

  const escolherArquivo = async () => {
    const result = await DocumentPicker.getDocumentAsync({});
    if (!result.canceled) {
      setArquivo(result.assets[0]);
    }
  };

  const salvar = () => {
    if (!titulo || !descricao) {
      Alert.alert('Campos obrigatórios', 'Preencha título e descrição.');
      return;
    }

    Alert.alert('Avaliação', 'Avaliação salva com sucesso.');
    navigation.goBack();
  };

  return (
    <ScreenContainer>
      <AppHeader title="Adicionar Avaliação" showBack onBack={() => navigation.goBack()} />

      <View style={styles.wrapper}>
        <InputField label="Título da Avaliação" placeholder="Ex.: Prova de Matemática" value={titulo} onChangeText={setTitulo} />
        <InputField label="Descrição" placeholder="Digite a descrição da avaliação" value={descricao} onChangeText={setDescricao} multiline />

        <Text style={styles.label}>Anexar Arquivo</Text>
        <TouchableOpacity style={styles.uploadBox} onPress={escolherArquivo}>
          <View style={styles.uploadIcon}>
            <Ionicons name="document-text" size={28} color={theme.colors.white} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.uploadTitle}>Escolher Arquivo</Text>
            <Text style={styles.uploadSub}>{arquivo ? arquivo.name : 'PDF, imagem ou documento'}</Text>
          </View>
          <Ionicons name="trash-outline" size={20} color={theme.colors.white} />
        </TouchableOpacity>

        <PrimaryButton title="Salvar" icon="log-in-outline" onPress={salvar} style={styles.saveBtn} />
        <PrimaryButton title="Cancelar" variant="secondary" onPress={() => navigation.goBack()} style={styles.cancelBtn} />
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
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 10,
  },
  uploadBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.input,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
  },
  uploadIcon: {
    width: 54,
    height: 54,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  uploadTitle: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  uploadSub: {
    color: '#A8BDDF',
    marginTop: 4,
  },
  saveBtn: {
    width: 150,
    alignSelf: 'center',
    marginTop: 8,
  },
  cancelBtn: {
    marginTop: 16,
  },
});