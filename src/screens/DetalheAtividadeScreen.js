import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function DetalheAtividadeScreen() {

const [resposta,setResposta]=useState("");
const [concluido,setConcluido]=useState(false);

return(

<View style={styles.container}>

<Text style={styles.title}>Prova de Matemática</Text>

<Text style={styles.desc}>
Responda as questões do arquivo PDF em anexo e as envie por aqui.
Lembre-se de revisar as respostas antes de enviar.
</Text>

<View style={styles.file}>
<Ionicons name="document-text-outline" size={22} color="#fff"/>
<Text style={styles.fileText}>Prova_matematica.pdf</Text>
</View>

<TextInput
style={styles.textarea}
placeholder="Digite sua resposta aqui..."
placeholderTextColor="#aaa"
multiline
value={resposta}
onChangeText={setResposta}
/>

<TouchableOpacity style={styles.button}>
<Text style={styles.buttonText}>Enviar Resposta</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.checkboxRow}
onPress={()=>setConcluido(!concluido)}
>

<View style={[styles.checkbox, concluido && styles.checkboxActive]}/>

<Text style={styles.checkboxText}>
Marcar como concluída
</Text>

</TouchableOpacity>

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
fontSize:22,
color:"#fff",
fontWeight:"bold",
marginBottom:10
},

desc:{
color:"#ccc",
marginBottom:20
},

file:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"#1B2F4B",
padding:10,
borderRadius:10,
marginBottom:20
},

fileText:{
color:"#fff",
marginLeft:10
},

textarea:{
backgroundColor:"#1B2F4B",
color:"#fff",
padding:10,
borderRadius:10,
height:120,
textAlignVertical:"top"
},

button:{
backgroundColor:"#2E6CF6",
padding:15,
borderRadius:10,
alignItems:"center",
marginTop:20
},

buttonText:{
color:"#fff",
fontWeight:"bold"
},

checkboxRow:{
flexDirection:"row",
alignItems:"center",
marginTop:20
},

checkbox:{
width:20,
height:20,
borderWidth:2,
borderColor:"#fff",
marginRight:10
},

checkboxActive:{
backgroundColor:"#2E6CF6"
},

checkboxText:{
color:"#fff"
}

});