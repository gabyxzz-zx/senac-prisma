import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function AtividadesAlunoScreen({navigation}){

return(

<View style={styles.container}>

<Text style={styles.title}>Olá, João</Text>

<View style={styles.card}>

<Text style={styles.cardTitle}>Prova de Matemática</Text>
<Text style={styles.date}>Envio até: 10/05/2024</Text>

<TouchableOpacity
style={styles.status}
onPress={()=>navigation.navigate("DetalheAtividade")}
>

<Text style={styles.statusText}>Pendente</Text>

</TouchableOpacity>

</View>

<View style={styles.card}>

<Text style={styles.cardTitle}>Trabalho de História</Text>
<Text style={styles.date}>Envio até: 05/05/2024</Text>

<TouchableOpacity style={styles.status}>
<Text style={styles.statusText}>Pendente</Text>
</TouchableOpacity>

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
fontSize:16,
fontWeight:"bold"
},

date:{
color:"#9CA3AF",
marginTop:5
},

status:{
backgroundColor:"#2E6CF6",
alignSelf:"flex-start",
padding:8,
borderRadius:8,
marginTop:10
},

statusText:{
color:"#fff"
}

});