import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdicionarAvaliacaoScreen from '../screens/AdicionarAvaliacaoScreen';
import AtividadesAlunoScreen from '../screens/AtividadesAlunoScreen';
import CadastroScreen from '../screens/CadastroScreen';
import DesempenhoAlunosScreen from '../screens/DesempenhoAlunosScreen';
import DetalheAtividadeScreen from '../screens/DetalheAtividadeScreen';
import EvolucaoAcademicaScreen from '../screens/EvolucaoAcademicaScreen';
import LoginScreen from '../screens/LoginScreen';
import NotificacoesScreen from '../screens/NotificacoesScreen';
import PainelAvaliacoesScreen from '../screens/PainelAvaliacoesScreen';
import PerfilAlunoScreen from '../screens/PerfilAlunoScreen';
import PerfilInstrutorScreen from '../screens/PerfilInstrutorScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Cadastro" component={CadastroScreen} />
        <Stack.Screen name="PerfilInstrutor" component={PerfilInstrutorScreen} />
        <Stack.Screen name="PainelAvaliacoes" component={PainelAvaliacoesScreen} />
        <Stack.Screen name="AdicionarAvaliacao" component={AdicionarAvaliacaoScreen} />
        <Stack.Screen name="DesempenhoAlunos" component={DesempenhoAlunosScreen} />
        <Stack.Screen name="PerfilAluno" component={PerfilAlunoScreen} />
        <Stack.Screen name="AtividadesAluno" component={AtividadesAlunoScreen} />
        <Stack.Screen name="DetalheAtividade" component={DetalheAtividadeScreen} />
        <Stack.Screen name="EvolucaoAcademica" component={EvolucaoAcademicaScreen} />
        <Stack.Screen name="Notificacoes" component={NotificacoesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}