import { StyleSheet, Text, TextInput, View } from "react-native";
import Button from "../components/Button";
import Header from "../components/Header";
import theme from "../styles/theme";

export default function NovaAvaliacao(){

return(

<View style={styles.container}>

<Header title="Adicionar Avaliação"/>

<View style={styles.form}>

<Text style={styles.label}>Título</Text>
<TextInput style={styles.input}/>

<Text style={styles.label}>Descrição</Text>
<TextInput style={styles.input} multiline/>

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
marginBottom:10,
color:"white"
}

});