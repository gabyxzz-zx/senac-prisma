import { StyleSheet, Text, View } from "react-native";

export default function Header({ title }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>SENAC PRISMA</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    paddingTop:50,
    paddingBottom:20,
    backgroundColor:"#133A66",
    alignItems:"center"
  },
  logo:{
    color:"white",
    fontSize:20,
    fontWeight:"bold"
  },
  title:{
    color:"white",
    marginTop:5
  }
});