import { StyleSheet, Text, View } from "react-native";

export default function EvolucaoAcademicaScreen(){

return(

<View style={styles.container}>

<Text style={styles.title}>Evolução Acadêmica</Text>

<View style={styles.mediaCard}>

<Text style={styles.media}>7,8</Text>
<Text style={styles.label}>Nota Média das Avaliações</Text>

</View>

<View style={styles.cardRow}>

<View style={styles.infoCard}>
<Text style={styles.infoNumber}>3</Text>
<Text style={styles.infoLabel}>Atividades Pendentes</Text>
</View>

<View style={styles.infoCard}>
<Text style={styles.infoNumber}>7,8</Text>
<Text style={styles.infoLabel}>Avaliações Concluídas</Text>
</View>

</View>

<View style={styles.taskCard}>
<Text style={styles.taskTitle}>Trabalho de Ciências</Text>
<Text style={styles.taskDate}>Enviado em: 01/05/2024</Text>
<Text style={styles.grade}>Nota: 8,5</Text>
</View>

</View>

);
}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F2442",
padding:20
},

title:{
color:"#fff",
fontSize:22,
fontWeight:"bold",
marginBottom:20
},

mediaCard:{
backgroundColor:"#1B2F4B",
padding:20,
borderRadius:12,
alignItems:"center"
},

media:{
color:"#fff",
fontSize:40,
fontWeight:"bold"
},

label:{
color:"#aaa"
},

cardRow:{
flexDirection:"row",
marginTop:20
},

infoCard:{
flex:1,
backgroundColor:"#1B2F4B",
padding:15,
borderRadius:12,
marginRight:10
},

infoNumber:{
color:"#fff",
fontSize:24,
fontWeight:"bold"
},

infoLabel:{
color:"#aaa"
},

taskCard:{
backgroundColor:"#1B2F4B",
padding:15,
borderRadius:12,
marginTop:20
},

taskTitle:{
color:"#fff",
fontWeight:"bold"
},

taskDate:{
color:"#aaa",
marginTop:5
},

grade:{
color:"#2E6CF6",
marginTop:5
}

});