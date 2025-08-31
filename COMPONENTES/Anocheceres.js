import { Image, View, Text, ScrollView, StyleSheet } from "react-native";
import React from "react";

function Anocheceres(props) {
  return (
    <View >
      <Image style={styles.anochecer} source={props.imagen}/>
      <Text style={styles.titulo}>{props.nombre}</Text>
    </View>
  );
}

export default Anocheceres;
const styles = StyleSheet.create({
  anochecer:{
      marginTop:10,
      borderRadius:8,
      width:300,
      height:300,
    },
  titulo:{
      fontSize:12,
      fontWeight:'bold',
      color:'blue',
  }
  });