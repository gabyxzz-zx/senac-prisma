import { StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import Header from "../components/Header";
import theme from "../styles/theme";

export default function PainelProfessor({navigation}){

return(

<View style={styles.container}>

<Header title="Painel de Avaliações"/>

<View style={styles.card}>

<Text style={styles.title}>Prova de Matemática</Text>
<Text style={styles.status}>Status: Ativa</Text>

</View>

<Button
title="+ Nova Avaliação"
onPress={()=>navigation.navigate("NovaAvaliacao")}
/>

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
marginBottom:20
},

title:{
color:"white",
fontWeight:"bold"
},

status:{
color:"#4ADE80"
}

});