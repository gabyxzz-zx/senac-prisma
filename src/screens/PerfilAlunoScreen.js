import { StyleSheet, Text, TextInput, View } from "react-native";
import Button from "../components/Button";
import Header from "../components/Header";
import theme from "../styles/theme";

export default function PerfilAluno(){

return(

<View style={styles.container}>

<Header title="Perfil do Aluno"/>

<View style={styles.form}>

<Text style={styles.label}>Nome</Text>
<TextInput style={styles.input} value="João da Silva"/>

<Text style={styles.label}>Email</Text>
<TextInput style={styles.input} value="joao@email.com"/>

<Button title="Salvar"/>

</View>

</View>

);
}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:theme.colors.background
},

form:{
padding:20
},

label:{
color:"white"
},

input:{
backgroundColor:"#233B5E",
padding:12,
borderRadius:8,
marginTop:5,
marginBottom:10,
color:"white"
}

});