import { StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import Header from "../components/Header";
import theme from "../styles/theme";

export default function HomeAluno({navigation}){

return(

<View style={styles.container}>

<Header title="Olá, João"/>

<View style={styles.card}>

<Text style={styles.title}>Prova de Matemática</Text>
<Text style={styles.subtitle}>Envio até: 10/05/2024</Text>

<Button
title="Responder"
onPress={()=>navigation.navigate("Prova")}
/>

</View>

<View style={styles.card}>

<Text style={styles.title}>Trabalho de História</Text>
<Text style={styles.subtitle}>Envio até: 05/05/2024</Text>

</View>

</View>

);
}

const styles=StyleSheet.create({
container:{
flex:1,
backgroundColor:theme.colors.background,
padding:20
},
card:{
backgroundColor:"#1B2F4B",
padding:20,
borderRadius:12,
marginBottom:15
},
title:{
color:"white",
fontSize:16,
fontWeight:"bold"
},
subtitle:{
color:"#9CA3AF"
}
});