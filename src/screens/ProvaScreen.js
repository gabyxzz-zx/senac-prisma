import { StyleSheet, Text, TextInput, View } from "react-native";
import Button from "../components/Button";
import Header from "../components/Header";
import theme from "../styles/theme";

export default function Prova(){

return(

<View style={styles.container}>

<Header title="Prova de Matemática"/>

<View style={styles.content}>

<Text style={styles.text}>
Responda as questões do PDF e envie por aqui
</Text>

<TextInput
style={styles.textarea}
placeholder="Digite sua resposta..."
multiline
/>

<Button title="Enviar Resposta"/>

</View>

</View>

);
}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:theme.colors.background
},

content:{
padding:20
},

text:{
color:"white",
marginBottom:10
},

textarea:{
height:150,
backgroundColor:"#233B5E",
borderRadius:10,
padding:10,
color:"white"
}

});