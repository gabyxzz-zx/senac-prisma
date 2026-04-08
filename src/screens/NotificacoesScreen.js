import { StyleSheet, Text, View } from "react-native";

export default function NotificacoesScreen(){

return(

<View style={styles.container}>

<Text style={styles.title}>Notificações</Text>

<View style={styles.card}>
<Text style={styles.cardTitle}>Nova avaliação publicada</Text>
<Text style={styles.cardText}>A prova de matemática foi adicionada.</Text>
</View>

<View style={styles.card}>
<Text style={styles.cardTitle}>Prazo próximo</Text>
<Text style={styles.cardText}>O trabalho de história vence amanhã.</Text>
</View>

<View style={styles.card}>
<Text style={styles.cardTitle}>Atividade corrigida</Text>
<Text style={styles.cardText}>Seu trabalho de ciências recebeu nota 8,5.</Text>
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

card:{
backgroundColor:"#1B2F4B",
padding:15,
borderRadius:12,
marginBottom:15
},

cardTitle:{
color:"#fff",
fontWeight:"bold"
},

cardText:{
color:"#aaa",
marginTop:5
}

});