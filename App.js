import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import NovaAvaliacao from "./src/screens/AdicionarAvaliacaoScreen";
import Cadastro from "./src/screens/CadastroScreen";
import PainelProfessor from "./src/screens/DesempenhoAlunosScreen";
import Desempenho from "./src/screens/DesempenhoScreen";
import DetalheAluno from "./src/screens/DetalheAlunoScreen";
import HomeAluno from "./src/screens/HomeAlunoScreen";
import Login from "./src/screens/LoginScreen";
import PerfilAluno from "./src/screens/PerfilAlunoScreen";
import PerfilProfessor from "./src/screens/PerfilProfessorScreen";
import Prova from "./src/screens/ProvaScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown:false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="HomeAluno" component={HomeAluno} />
        <Stack.Screen name="Prova" component={Prova} />
        <Stack.Screen name="PerfilAluno" component={PerfilAluno} />
        <Stack.Screen name="Desempenho" component={Desempenho} />
        <Stack.Screen name="DetalheAluno" component={DetalheAluno} />
        <Stack.Screen name="PainelProfessor" component={PainelProfessor} />
        <Stack.Screen name="NovaAvaliacao" component={NovaAvaliacao} />
        <Stack.Screen name="PerfilProfessor" component={PerfilProfessor} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}